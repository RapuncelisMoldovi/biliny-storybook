import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ExpeditionBriefing } from "./expedition-briefing";

const fights = [
  { id: "upyr", name: "Упырь", role: "обычный" as const, hp: 120, damage: 6.7, damageType: "физический", habits: ["Укус"] },
  { id: "pes", name: "Голодный пёс", role: "обычный" as const, hp: 101, damage: 5.8, damageType: "физический", habits: ["Рывок"] },
  { id: "vedma", name: "Ведьма-знахарка", role: "элита" as const, hp: 136, damage: 13.8, damageType: "магия", habits: ["Порча"] },
];

describe("Expedition briefing", () => {
  it("renders all three fights in sequence and starts when forces allow", () => {
    const onStart = vi.fn();
    render(
      <ExpeditionBriefing
        locationName="Заброшенная весь"
        levelBand="Локация · ур. 1–3"
        description="Три боя подряд."
        fights={fights}
        entryCost={5}
        forces={{ value: 14, max: 20 }}
        bonusLabel="+30 XP · +40 ср"
        potionsCount={3}
        onStart={onStart}
      />,
    );

    expect(screen.getByText("Упырь")).toBeInTheDocument();
    expect(screen.getByText("Голодный пёс")).toBeInTheDocument();
    expect(screen.getByText("Ведьма-знахарка")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Начать вылазку (5 Сил)" }));
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it("disables start and shows a status warning when forces are short", () => {
    render(
      <ExpeditionBriefing
        locationName="Заброшенная весь"
        levelBand="Локация · ур. 1–3"
        description="Три боя подряд."
        fights={fights}
        entryCost={5}
        forces={{ value: 3, max: 20 }}
        bonusLabel="+30 XP · +40 ср"
        potionsCount={3}
      />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("Не хватает Сил");
    expect(screen.getByRole("button", { name: "Недостаточно Сил" })).toBeDisabled();
  });
});
