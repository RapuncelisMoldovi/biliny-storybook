import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MapLegend } from "./map-legend";

describe("Map legend", () => {
  it("names the three cell states", () => {
    const { container } = render(<MapLegend />);
    expect(screen.getByText("ты здесь")).toBeInTheDocument();
    expect(screen.getByText("вылазка")).toBeInTheDocument();
    expect(screen.getByText("закрыта или позже")).toBeInTheDocument();
    // Every mark is a drawn hexagon; none is a text character or an emoji.
    expect(container.querySelectorAll("svg polygon.map-legend__hex")).toHaveLength(3);
    expect(container.querySelector(".map-legend__hex--closed")).toHaveAttribute("points", expect.stringMatching(/^42\.00,4\.00 80\.54,26\.00/));
  });
});
