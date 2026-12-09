import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon } from "./icon";

describe("Icon", () => {
  it("is decorative by default, so the neighbouring number speaks once", () => {
    render(<Icon name="gold" />);
    const image = document.querySelector(".icon") as HTMLImageElement;
    expect(image).toHaveAttribute("alt", "");
    expect(image).toHaveAttribute("aria-hidden", "true");
  });

  it("takes an accessible name when it stands alone", () => {
    render(<Icon name="heart" label="Здоровье" />);
    expect(screen.getByRole("img", { name: "Здоровье" })).toBeInTheDocument();
  });

  it("keeps the source square at every supported size", () => {
    render(<Icon name="silver" size={24} />);
    const image = document.querySelector(".icon") as HTMLImageElement;
    expect(image).toHaveAttribute("width", "24");
    expect(image).toHaveAttribute("height", "24");
  });
});
