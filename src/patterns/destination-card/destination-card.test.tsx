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
        action={{ label: "Войти в Острог (лечение)" }}
      />,
    );
    expect(screen.getByText("◈ Текущая точка")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Войти в Острог (лечение)" })).toBeEnabled();
  });

  it("disables a locked place and keeps the reason", () => {
    render(<DestinationCard name="Курган" kind="locked" reason="Нужен 6-й уровень" summary="Локация 6–10-го уровня." />);
    expect(screen.getByText("🔒 Нужен 6-й уровень")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Нужен 6-й уровень" })).toBeDisabled();
    expect(screen.getByText("Нужен 6-й уровень. Выбрать другую точку можно без потери Сил.")).toBeInTheDocument();
  });

  it("marks a later landmark with an empty diamond", () => {
    render(<DestinationCard name="Поле" kind="later" reason="Экран позже" summary="Ориентир." />);
    expect(screen.getByText("◇ Экран позже")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Экран позже" })).toBeDisabled();
  });
});
