import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MapNode } from "./map-node";

describe("Map node", () => {
  it("marks the hero's current point", () => {
    render(<MapNode name="Острог" state="current" />);
    const pin = screen.getByRole("button", { name: "Острог" });
    expect(pin).toHaveAttribute("aria-current", "true");
    expect(pin).toHaveClass("map-pin--current");
  });

  it("can be current and selected at once", () => {
    render(<MapNode name="Острог" state="current" selected />);
    const pin = screen.getByRole("button", { name: "Острог" });
    expect(pin).toHaveClass("map-pin--current");
    expect(pin).toHaveClass("map-pin--selected");
  });

  it("raises the pin for the hover story", () => {
    render(<MapNode name="Тихий бор" raised />);
    expect(screen.getByRole("button", { name: "Тихий бор" })).toHaveClass("is-hover");
  });
});
