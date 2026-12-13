import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MapLegend } from "./map-legend";

describe("Map legend", () => {
  it("names the three marks", () => {
    render(<MapLegend />);
    expect(screen.getByText("текущая точка")).toBeInTheDocument();
    expect(screen.getByText("вылазка")).toBeInTheDocument();
    expect(screen.getByText("будущая точка")).toBeInTheDocument();
  });
});
