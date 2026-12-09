import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BagCell } from "./bag-cell";

describe("BagCell", () => {
  it("shows the painted item inside the rarity frame", () => {
    render(<BagCell label="Меч зари" filled rarity="divine" art="weapon" />);
    expect(screen.getByRole("button", { name: "Меч зари" })).toHaveClass("bag-cell--filled", "bag-cell--divine");
    expect(document.querySelector(".bag-cell__art")).toBeInTheDocument();
    expect(document.querySelectorAll(".divine-sparkles i")).toHaveLength(3);
  });

  it("keeps the recommended item in the accessible name", () => {
    render(<BagCell label="Меч зари" filled rarity="divine" art="weapon" recommended />);
    const cell = screen.getByRole("button", { name: "Меч зари, рекомендуется" });
    expect(cell).toHaveClass("bag-cell--recommended");
  });
});
