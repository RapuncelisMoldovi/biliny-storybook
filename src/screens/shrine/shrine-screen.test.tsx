import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { shrineReducer, SHRINE_HINT, type ShrineState } from "./shrine-state";
import { ShrineScreen } from "./shrine-screen";

const base: ShrineState = {
  level: 5,
  gold: 2,
  yahont: 0,
  changesToday: 0,
  patrons: ["perun", "mokosh"],
  prayers: ["perun-strike", "mokosh-yarn"],
  seat: 1,
  prayerSeat: 0,
  view: "perun",
  pending: null,
  note: SHRINE_HINT,
};

describe("Shrine rules", () => {
  it("spends one gold and clears the leaving god's prayer", () => {
    const pending = shrineReducer(base, { type: "propose", godId: "veles" });
    const next = shrineReducer(pending, { type: "confirm" });
    expect(next.gold).toBe(1);
    expect(next.patrons[1]).toBe("veles");
    expect(next.prayers[1]).toBeNull();
    expect(next.prayers[0]).toBe("perun-strike");
  });

  it("refuses a swap without gold", () => {
    const pending = shrineReducer({ ...base, gold: 0 }, { type: "propose", godId: "veles" });
    const next = shrineReducer(pending, { type: "confirm" });
    expect(next.patrons[1]).toBe("mokosh");
    expect(next.gold).toBe(0);
    expect(next.note).toBe("Нужен 1 златник.");
  });

  it("keeps the second seat shut before level 5", () => {
    const next = shrineReducer(
      { ...base, level: 4, patrons: ["perun", null], prayers: ["perun-strike", null], seat: 0 },
      { type: "seat", seat: 1 },
    );
    expect(next.seat).toBe(0);
    expect(next.note).toBe("Второй покровитель откроется на 5-м уровне.");
  });

  it("lets one patron fill both prayer slots", () => {
    const one: ShrineState = {
      ...base,
      patrons: ["perun", null],
      prayers: [null, null],
      prayerSeat: 0,
    };
    const first = shrineReducer(one, { type: "prayer", prayerId: "perun-strike" });
    const second = shrineReducer({ ...first, prayerSeat: 1 }, { type: "prayer", prayerId: "perun-oath" });
    expect(second.prayers).toEqual(["perun-strike", "perun-oath"]);
    expect(second.patrons).toEqual(["perun", null]);
  });

  it("spends a yahont on a second patron the same day", () => {
    const once = shrineReducer(shrineReducer({ ...base, yahont: 1 }, { type: "propose", godId: "veles" }), { type: "confirm" });
    expect(once.changesToday).toBe(1);
    expect(once.gold).toBe(1);
    const again = shrineReducer(shrineReducer(once, { type: "propose", godId: "svarog" }), { type: "confirm" });
    expect(again.yahont).toBe(0);
    expect(again.gold).toBe(1);
    expect(again.patrons[1]).toBe("svarog");
  });

  it("refuses a second patron change without a yahont", () => {
    const once = shrineReducer(shrineReducer(base, { type: "propose", godId: "veles" }), { type: "confirm" });
    const again = shrineReducer(shrineReducer(once, { type: "propose", godId: "svarog" }), { type: "confirm" });
    expect(again.patrons[1]).toBe("veles");
    expect(again.note).toBe("Нужен 1 яхонт.");
  });

  it("releases the second patron for free", () => {
    const next = shrineReducer(base, { type: "release", godId: "perun" });
    expect(next.patrons).toEqual(["perun", null]);
    expect(next.prayers[1]).toBeNull();
    expect(next.gold).toBe(2);
    expect(next.changesToday).toBe(0);
  });

  it("takes a prayer back out of its slot instead of copying it", () => {
    const next = shrineReducer(base, { type: "prayer", prayerId: "perun-strike" });
    expect(next.prayers[0]).toBeNull();
    expect(next.prayers.filter((id) => id === "perun-strike")).toHaveLength(0);
  });
});

describe("Shrine screen", () => {
  it("names both patrons and the price of a change", () => {
    render(<ShrineScreen />);
    expect(screen.getByRole("heading", { name: "Капище" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Перун/ }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button", { name: /Мокошь/ }).length).toBeGreaterThan(0);
    expect(screen.getByRole("status")).toHaveTextContent("1 златник");
  });

  it("asks before spending gold", () => {
    render(<ShrineScreen />);
    fireEvent.click(screen.getByRole("button", { name: "Следующий бог" }));
    fireEvent.click(screen.getByRole("button", { name: "Следующий бог" }));
    fireEvent.click(screen.getByRole("button", { name: "Сменить · 1 зл" }));
    expect(screen.getByText(/Сменить Мокошь на Велеса за 1 златник\?/)).toBeInTheDocument();
  });
});
