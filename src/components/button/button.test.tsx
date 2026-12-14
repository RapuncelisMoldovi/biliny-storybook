import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("renders a native button with type=button", () => {
    render(<Button>В бой</Button>);
    const button = screen.getByRole("button", { name: "В бой" });
    expect(button).toHaveAttribute("type", "button");
  });

  it("renders an anchor when href is set, so link semantics survive", () => {
    render(<Button href="#hero">Лист героя</Button>);
    const link = screen.getByRole("link", { name: "Лист героя" });
    expect(link).toHaveAttribute("href", "#hero");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("makes a disabled anchor inert instead of leaving a live link", () => {
    render(
      <Button href="#hero" disabled>
        Лист героя
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Лист героя" });
    expect(link).toHaveAttribute("aria-disabled", "true");
    expect(link).toHaveAttribute("tabindex", "-1");
  });

  it("marks a pending anchor with aria-busy and keeps its label", () => {
    render(
      <Button href="#hero" pending>
        Сохраняется
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Сохраняется" });
    expect(link).toHaveAttribute("aria-busy", "true");
  });

  it("marks a pending action with aria-busy and keeps the label", () => {
    render(<Button pending>Сохраняется</Button>);
    const button = screen.getByRole("button", { name: "Сохраняется" });
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).not.toBeDisabled();
  });

  it("keeps a disabled button legible instead of removing it", () => {
    render(<Button disabled>Недоступно</Button>);
    expect(screen.getByRole("button", { name: "Недоступно" })).toBeDisabled();
  });

  it("hides a decorative icon from the accessibility tree", () => {
    render(<Button icon="⚔">В бой</Button>);
    const icon = document.querySelector(".btn__icon");
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("button", { name: "В бой" })).toBeInTheDocument();
  });

  it("applies size and variant as classes, not inline styles", () => {
    render(
      <Button size="sm" variant="primary">
        Идти
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Идти" });
    expect(button).toHaveClass("btn", "btn--sm", "btn--primary");
  });

  it("forwards the pressed state of a toggle", () => {
    const { rerender } = render(<Button aria-pressed={false}>На всю ширину</Button>);
    expect(screen.getByRole("button", { name: "На всю ширину" })).toHaveAttribute("aria-pressed", "false");
    rerender(
      <Button aria-pressed href="#map">
        Свернуть карту
      </Button>,
    );
    expect(screen.getByRole("link", { name: "Свернуть карту" })).toHaveAttribute("aria-pressed", "true");
  });
});
