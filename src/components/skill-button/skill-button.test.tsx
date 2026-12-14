import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkillButton } from "./skill-button";

const skill = {
  id: "lunge",
  name: "Выпад",
  description: "Колющий удар с шагом вперёд: пробивает часть брони.",
  cost: "9",
  meta: "9 духа · кд 2",
};

describe("SkillButton", () => {
  it("links the square to its tooltip by name and description", () => {
    render(<SkillButton {...skill} />);
    const button = screen.getByRole("button", { name: "Выпад" });
    const tooltip = screen.getByRole("tooltip");
    expect(button).toHaveAttribute("aria-describedby", tooltip.id);
    expect(tooltip).toHaveTextContent("Выпад");
    expect(tooltip).toHaveTextContent("пробивает часть брони");
    expect(tooltip).toHaveTextContent("9 духа · кд 2");
  });

  it("shows a labelled art placeholder until a PNG exists", () => {
    render(<SkillButton {...skill} glyph="➜" />);
    const placeholder = document.querySelector(".skill__placeholder") as HTMLElement;
    expect(placeholder).toHaveAttribute("data-slot", "lunge · 64×64");
    expect(placeholder).toHaveTextContent("➜");
    expect(document.querySelector(".skill__image")).toBeNull();
  });

  it("renders the PNG inside the square when one is provided", () => {
    render(<SkillButton {...skill} icon="/skills/lunge.png" />);
    const image = document.querySelector(".skill__image") as HTMLImageElement;
    expect(image).toHaveAttribute("src", "/skills/lunge.png");
    expect(image).toHaveAttribute("alt", "");
    expect(document.querySelector(".skill__placeholder")).toBeNull();
  });

  it("keeps a disabled skill readable and still describes it", () => {
    render(<SkillButton {...skill} disabled />);
    const button = screen.getByRole("button", { name: "Выпад" });
    expect(button).toBeDisabled();
    expect(screen.getByRole("tooltip")).toHaveTextContent("Колющий удар");
  });

  it("puts the cost on a badge, not in the accessible name", () => {
    render(<SkillButton {...skill} />);
    expect(screen.getByRole("button", { name: "Выпад" })).toBeInTheDocument();
    expect(document.querySelector(".skill__cost")).toHaveTextContent("9");
  });

  it("shows the current rank on the tile, in the accessible name and in the tooltip", () => {
    render(<SkillButton {...skill} rank={2} />);
    const button = screen.getByRole("button", { name: "Выпад, ранг 2" });
    expect(button).toBeInTheDocument();
    expect(document.querySelector(".skill__rank")).toHaveTextContent("р. 2");
    expect(screen.getByRole("tooltip")).toHaveTextContent("Выпад · ранг 2");
  });
});
