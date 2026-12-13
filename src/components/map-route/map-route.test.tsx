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
});
