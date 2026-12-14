import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MapRoute } from "./map-route";

describe("Map route", () => {
  it("names an open path and a closed path", () => {
    const { rerender } = render(<MapRoute />);
    expect(screen.getByRole("img", { name: "Маршрут к доступной точке" })).toBeInTheDocument();
    rerender(<MapRoute tone="closed" />);
    expect(screen.getByRole("img", { name: "Маршрут к закрытой точке" })).toHaveClass("map-route--closed");
  });

  it("runs from one cell centre to the next", () => {
    const { container } = render(<MapRoute />);
    const line = container.querySelector(".map-route__line") as SVGLineElement;
    expect([line.getAttribute("x1"), line.getAttribute("y1"), line.getAttribute("x2"), line.getAttribute("y2")]).toEqual([
      "0",
      "76",
      "132",
      "0",
    ]);
  });

  it("inside the field takes the ends it is given and stays decoration", () => {
    const { container } = render(<MapRoute embedded tone="closed" ends={{ x1: 60, y1: 460, x2: 324, y2: 156 }} />);
    const svg = container.querySelector("svg") as SVGSVGElement;
    expect(svg).toHaveClass("map-route--embedded", "map-route--closed");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).not.toHaveAttribute("role");
    const line = container.querySelector(".map-route__line") as SVGLineElement;
    expect([line.getAttribute("x1"), line.getAttribute("y1"), line.getAttribute("x2"), line.getAttribute("y2")]).toEqual([
      "60",
      "460",
      "324",
      "156",
    ]);
  });
});
