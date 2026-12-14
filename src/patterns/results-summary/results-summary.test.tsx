import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ResultsSummary } from "./results-summary";

const rows = [{ label: "Опыт", value: "+150" }];

describe("ResultsSummary level-up details", () => {
  it("lists the new level, points, unlocked skills and rank-ups", () => {
    render(
      <ResultsSummary
        outcome="win"
        rows={rows}
        levelUp={{ level: 5, points: 2, unlockedSkills: ["Боевой клич"], rankedSkills: [{ name: "Выпад", rank: 2 }] }}
      />,
    );
    expect(screen.getByText("Новый уровень: 5!")).toBeInTheDocument();
    expect(screen.getByText(/Получено очков характеристик: 2/)).toBeInTheDocument();
    expect(screen.getByText(/Открыты умения: Боевой клич/)).toBeInTheDocument();
    expect(screen.getByText(/Ранги повышены: Выпад — ранг 2/)).toBeInTheDocument();
  });

  it("keeps the plain result clean when no level was gained", () => {
    render(<ResultsSummary outcome="win" rows={rows} />);
    expect(screen.queryByText(/Новый уровень/)).toBeNull();
    expect(screen.queryByText(/Открыты умения/)).toBeNull();
  });
});
