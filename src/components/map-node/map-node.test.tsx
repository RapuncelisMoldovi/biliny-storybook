import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MapNode, hexPoints, mapNodeSpoken } from "./map-node";

const art = "ves.png";

describe("Map node", () => {
  it("names the cell and its status", () => {
    render(<MapNode name="Тихий бор" art={art} />);
    expect(screen.getByRole("button", { name: "Тихий бор. доступна для вылазки" })).toBeInTheDocument();
  });

  it("marks the hero's current point", () => {
    render(<MapNode name="Острог" art={art} sub="ты здесь" state="current" />);
    const cell = screen.getByRole("button", { name: "Острог. ты здесь" });
    expect(cell).toHaveAttribute("aria-current", "location");
    expect(cell).toHaveAttribute("aria-pressed", "false");
  });

  it("can be current and selected at once", () => {
    render(<MapNode name="Острог" art={art} sub="ты здесь" state="current" selected />);
    expect(screen.getByRole("button", { name: "Острог. ты здесь" })).toHaveAttribute("aria-pressed", "true");
  });

  it("keeps a locked cell focusable and names its requirement", () => {
    const onClick = vi.fn();
    const { container } = render(
      <MapNode name="Курган" art={art} sub="6-й уровень" spoken="нужен 6-й уровень" state="locked" onClick={onClick} />,
    );
    const cell = screen.getByRole("button", { name: "Курган. нужен 6-й уровень" });
    expect(cell).toHaveClass("hex-node", "is-locked");
    expect(cell.querySelector<HTMLElement>(".hex-pic")?.style.backgroundImage).toContain("ves.png");
    // The plate repeats the name and the short reason; both stay out of the accessibility tree.
    const plate = container.querySelector(".hex-plate") as HTMLElement;
    expect(plate.closest("[aria-hidden='true']")).not.toBeNull();
    expect(plate.textContent).toBe("Курган6-й уровень");
    expect(plate.querySelector("svg.hex-ico")).not.toBeNull();
    fireEvent.click(cell);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("tells a later cell by its dashed diamond", () => {
    const { container } = render(<MapNode name="Часовня" art={art} sub="позже" state="later" />);
    expect(screen.getByRole("button", { name: "Часовня. позже" })).toHaveClass("is-later");
    expect(container.querySelector(".hex-plate svg path")?.getAttribute("stroke-dasharray")).not.toBeNull();
  });

  it("raises the cell for the hover story", () => {
    render(<MapNode name="Тихий бор" art={art} raised />);
    expect(screen.getByRole("button", { name: "Тихий бор. доступна для вылазки" })).toHaveClass("is-hover");
  });

  it("draws the hexagon from the cell box", () => {
    expect(hexPoints(0)).toBe("42.00,0.00 84.00,24.00 84.00,72.00 42.00,96.00 0.00,72.00 0.00,24.00");
    expect(mapNodeSpoken({ name: "Острог", state: "current" })).toBe("Острог. ты здесь");
    expect(mapNodeSpoken({ name: "Острог" })).toBe("Острог. доступна для вылазки");
  });
});
