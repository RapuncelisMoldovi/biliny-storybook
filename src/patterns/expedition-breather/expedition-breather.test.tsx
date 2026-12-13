import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ExpeditionBreather } from "./expedition-breather";

describe("Expedition breather", () => {
  it("disables drinking a potion when none are left", () => {
    render(
      <ExpeditionBreather
        fightDone={2}
        totalFights={3}
        hp={{ value: 78, max: 140 }}
        sp={{ value: 18, max: 30 }}
        nextEnemyName="Ведьма-знахарка"
        nextEnemyMeta="элита · 136 ХП · урон 13,8"
        potionsLeft={0}
      />,
    );
    expect(screen.getByRole("button", { name: "Зелий не осталось" })).toBeDisabled();
  });

  it("triggers continue and abort actions", () => {
    const onNext = vi.fn();
    const onAbort = vi.fn();
    render(
      <ExpeditionBreather
        fightDone={1}
        totalFights={3}
        hp={{ value: 100, max: 140 }}
        sp={{ value: 20, max: 30 }}
        nextEnemyName="Голодный пёс"
        nextEnemyMeta="обычный · 101 ХП"
        potionsLeft={2}
        onNextFight={onNext}
        onAbort={onAbort}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "К следующему бою" }));
    fireEvent.click(screen.getByRole("button", { name: "Прервать вылазку" }));
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onAbort).toHaveBeenCalledTimes(1);
  });
});
