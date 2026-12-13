import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OstrogScreen } from "./ostrog-screen";
import { OSTROG_HINT, ostrogReducer, type OstrogState } from "./ostrog-state";

const baseState: OstrogState = {
  mood: "night",
  place: "healer",
  hp: { value: 68, max: 140 },
  sp: { value: 12, max: 30 },
  bagCount: 18,
  silverLabel: "2 зл 50 ср",
  freePoints: 4,
  patronsLabel: "Перун · Мокошь",
  prayersLabel: "Громовой удар · Пряжа",
  note: OSTROG_HINT,
};

describe("Ostrog reducer", () => {
  it("switches day and night lighting", () => {
    const day = ostrogReducer(baseState, { type: "mood", mood: "day" });
    expect(day.mood).toBe("day");
  });

  it("restores HP and SP for free at the healer", () => {
    const healed = ostrogReducer(baseState, { type: "heal" });
    expect(healed.hp.value).toBe(140);
    expect(healed.sp.value).toBe(30);
    expect(healed.note).toContain("140/140");
  });
});

describe("Ostrog screen", () => {
  it("renders the six places and heals when wounded", () => {
    render(<OstrogScreen hp={{ value: 68, max: 140 }} sp={{ value: 12, max: 30 }} />);
    expect(screen.getByRole("heading", { name: "Острог Заречья" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Воевода/ }).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "Исцелить полностью" }));
    expect(screen.getByText("140 / 140")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Силы восстановлены" })).toBeDisabled();
  });

  it("shows the priestess portrait and marks non-MVP places as later", () => {
    render(<OstrogScreen selectedPlace="priest" />);
    expect(screen.getByRole("img", { name: "Жрица у требного огня" })).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: /Воевода/ })[0]!);
    expect(screen.getByRole("button", { name: "Появится после MVP" })).toBeDisabled();
  });
});
