import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Bar } from "./bar";

describe("Bar", () => {
  it("exposes the value as an image with a sentence, not a colour", () => {
    render(<Bar value={96} max={130} label="Здоровье 96 из 130" />);
    expect(screen.getByRole("img", { name: "Здоровье 96 из 130" })).toBeInTheDocument();
  });

  it("clamps values above the maximum", () => {
    render(<Bar value={140} max={130} />);
    const fill = document.querySelector(".bar > i") as HTMLElement;
    expect(fill.style.width).toBe("100%");
  });

  it("clamps negative values to zero", () => {
    render(<Bar value={-10} max={130} />);
    const fill = document.querySelector(".bar > i") as HTMLElement;
    expect(fill.style.width).toBe("0%");
  });

  it("survives a zero maximum without dividing by zero", () => {
    render(<Bar value={0} max={0} />);
    const fill = document.querySelector(".bar > i") as HTMLElement;
    expect(fill.style.width).toBe("0%");
  });
});
