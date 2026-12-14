import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DestinationCard } from "./destination-card";

describe("Destination card", () => {
  it("offers the raid as a link", () => {
    render(
      <DestinationCard
        name="Заброшенная весь"
        summary="Три боя."
        action={{ label: "К вылазке (5 Сил)", href: "#expedition" }}
      />,
    );
    expect(screen.getByText("◆ Доступна для вылазки")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "К вылазке (5 Сил)" })).toHaveAttribute("href", "#expedition");
  });

  it("names the current point and keeps the action", () => {
    render(
      <DestinationCard
        name="Острог"
        kind="current"
        summary="Безопасный город."
        action={{ label: "Войти в Острог" }}
      />,
    );
    expect(screen.getByText("◈ Текущая точка")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Войти в Острог" })).toBeEnabled();
  });

  it("disables a locked place and keeps the reason", () => {
    const { container } = render(
      <DestinationCard name="Курган" kind="locked" reason="Нужен 6-й уровень" summary="Локация 6–10-го уровня." />,
    );
    const badge = container.querySelector(".destination-card__badge--locked") as HTMLElement;
    // The lock is a drawn glyph, never an emoji; the reason follows it.
    expect(badge.querySelector("svg.hex-ico")).not.toBeNull();
    expect(badge.textContent).toBe("Нужен 6-й уровень");
    expect(screen.getByRole("button", { name: "Нужен 6-й уровень" })).toBeDisabled();
    expect(screen.getByText("Нужен 6-й уровень. Выбрать другую точку можно без потери Сил.")).toBeInTheDocument();
  });

  it("marks a later landmark with an empty diamond and «позже»", () => {
    render(<DestinationCard name="Поле" kind="later" reason="Позже" summary="Ориентир." />);
    expect(screen.getByText("◇ Позже")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Позже" })).toBeDisabled();
  });
});
