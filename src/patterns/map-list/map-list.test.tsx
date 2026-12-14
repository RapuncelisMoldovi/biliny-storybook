import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { mapDestinations, mapOrigin } from "../../fixtures";
import { MapList, mapListOrder } from "./map-list";

const mount = (props: Partial<Parameters<typeof MapList>[0]> = {}) => (
  <MapList places={mapDestinations} origin={mapOrigin} {...props} />
);

describe("Map list", () => {
  it("lists all twelve destinations, the hero's point first", () => {
    render(mount());
    const rows = screen.getAllByRole("button");
    expect(rows.map((row) => row.textContent)).toEqual([
      "Острогты здесь",
      "Тихий бордоступна для вылазки",
      "Заброшенная весьдоступна для вылазки",
      "Курганнужен 6-й уровень",
      "Логовопозже",
      "Волчья тропапозже",
      "Кладбищепозже",
      "Часовняпозже",
      "Травыпозже",
      "Бродпозже",
      "Полепозже",
      "Мельницапозже",
    ]);
    expect(screen.getByRole("list", { name: "Точки пути" })).toBeInTheDocument();
    expect(rows[0]).toHaveAttribute("aria-current", "location");
    expect(rows[3]).toHaveClass("is-locked");
    expect(rows[4]).toHaveClass("is-later");
  });

  it("marks the chosen row and reports a choice", () => {
    const onSelect = vi.fn();
    render(mount({ selected: "ves", onSelect }));
    expect(screen.getByRole("button", { name: /Заброшенная весь/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /Тихий бор/ })).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(screen.getByRole("button", { name: /Курган/ }));
    expect(onSelect).toHaveBeenCalledWith("kurgan");
  });

  it("orders a different origin first", () => {
    expect(mapListOrder(mapDestinations, "bor")[0]).toMatchObject({ id: "bor" });
    expect(mapListOrder(mapDestinations, "bor")).toHaveLength(12);
  });
});
