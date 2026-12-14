import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HEX } from "../../components/map-node/map-node";
import { mapDestinations, mapOrigin } from "../../fixtures";
import { MAP_FIELD, MAP_FIT_MIN, MAP_STAGE, MAP_ZOOM, MapField, cellOrigin, mapFit, mapFrameMode } from "./map-field";

const mount = (props: Partial<Parameters<typeof MapField>[0]> = {}) => (
  <MapField places={mapDestinations} origin={mapOrigin} {...props} />
);

const centre = (id: string) => {
  const place = mapDestinations.find((destination) => destination.id === id)!;
  const origin = cellOrigin(place.col, place.row);
  return [origin.left + HEX.w / 2, origin.top + HEX.h / 2];
};

const cellAt = (col: number, row: number) => MAP_FIELD[row]?.[col]?.replace("~", "");

const stageTransform = (container: HTMLElement) =>
  (container.querySelector(".map-stage") as HTMLElement).style.transform;

describe("Map field", () => {
  it("is 600 by 508 with a 16 px margin, and keeps the list rule of the prototype", () => {
    expect(MAP_STAGE).toEqual({ w: 600, h: 508 });
    expect(MAP_FIELD).toHaveLength(6);
    expect(MAP_FIELD.every((row) => row.length === 6)).toBe(true);
    expect(mapFit(666)).toBe(1);
    expect(mapFit(540)).toBe(MAP_FIT_MIN);
    expect(mapFrameMode(540)).toBe("hex");
    expect(mapFrameMode(539)).toBe("list");
  });

  it("stands every destination on its own cell, the hero's point on the origin cell", () => {
    for (const place of mapDestinations) expect(cellAt(place.col, place.row)).toBe(place.id);
    expect(cellAt(0, 5)).toBe(mapOrigin);
    expect(mapDestinations).toHaveLength(12);
  });

  it("reads the twelve destinations as cells, row by row", () => {
    const { container } = render(mount());
    const cells = [...container.querySelectorAll("button.hex-node")];
    expect(cells.map((cell) => cell.textContent?.split(".")[0])).toEqual([
      "Курган",
      "Логово",
      "Волчья тропа",
      "Кладбище",
      "Тихий бор",
      "Часовня",
      "Травы",
      "Заброшенная весь",
      "Брод",
      "Острог",
      "Поле",
      "Мельница",
    ]);
    const ostrog = screen.getByRole("button", { name: "Острог. ты здесь" });
    expect(ostrog).toHaveAttribute("aria-current", "location");
    // The origin cell: the first column of the bottom row, on the quiet margin.
    expect(ostrog.style.left).toBe("16px");
    expect(ostrog.style.top).toBe("396px");
  });

  it("fills the other cells with terrain that is no control", () => {
    const { container } = render(mount());
    const terrain = container.querySelector(".hex-layer--terrain") as HTMLElement;
    expect(terrain).toHaveAttribute("aria-hidden", "true");
    expect(terrain.querySelectorAll(".hex-cell")).toHaveLength(36 - mapDestinations.length);
    expect(terrain.querySelectorAll("button, [role], [tabindex]")).toHaveLength(0);
    const pictures = new Set(
      [...terrain.querySelectorAll<HTMLElement>(".hex-cell")].map((cell) => cell.style.backgroundImage),
    );
    expect(pictures.size).toBe(10);
  });

  it("moves only the selection and draws the route from the hero's cell", () => {
    const { container } = render(mount());
    expect(screen.getByRole("button", { name: /^Заброшенная весь/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /^Тихий бор/ }));
    expect(screen.getByRole("button", { name: /^Тихий бор/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /^Заброшенная весь/ })).toHaveAttribute("aria-pressed", "false");
    // The hero has not moved.
    expect(screen.getByRole("button", { name: "Острог. ты здесь" })).toHaveAttribute("aria-current", "location");
    const route = container.querySelector(".map-route") as SVGSVGElement;
    expect(route).toHaveClass("map-route--open");
    const line = route.querySelector(".map-route__line") as SVGLineElement;
    expect([line.getAttribute("x1"), line.getAttribute("y1"), line.getAttribute("x2"), line.getAttribute("y2")]).toEqual(
      [...centre("ostrog"), ...centre("bor")].map(String),
    );
  });

  it("keeps a locked place readable but without an action", () => {
    const { container } = render(mount());
    fireEvent.click(screen.getByRole("button", { name: /^Курган/ }));
    expect(container.querySelector(".map-route")).toHaveClass("map-route--closed");
    const action = screen.getByRole("button", { name: "Нужен 6-й уровень" });
    expect(action).toBeDisabled();
    fireEvent.click(action);
    expect(screen.getByRole("button", { name: /^Курган/ })).toHaveAttribute("aria-pressed", "true");
  });

  it("offers the hub when the hero's own point is selected, without a route", () => {
    const { container } = render(mount({ defaultSelected: "ostrog" }));
    expect(container.querySelector(".map-route")).toBeNull();
    expect(screen.getByRole("button", { name: "Войти в Острог" })).toBeEnabled();
    expect(container.querySelector(".map-expanded-hud__badge")).toHaveTextContent("◈ Текущая точка");
  });

  it("zooms in steps and stops at the limits", () => {
    const { container } = render(mount());
    const zoomIn = () => screen.getByRole("button", { name: "Приблизить карту" });
    const label = () => screen.getByTitle("Сбросить масштаб до 100%");
    expect(stageTransform(container)).toBe("translate(-50%, -50%) scale(1)");
    expect(screen.getByRole("button", { name: "Отдалить карту" })).toBeDisabled();
    fireEvent.click(zoomIn());
    expect(label()).toHaveTextContent("140%");
    expect(stageTransform(container)).toBe("translate(-50%, -50%) scale(1.4)");
    fireEvent.click(zoomIn());
    expect(label()).toHaveTextContent("180%");
    expect(zoomIn()).toBeDisabled();
    fireEvent.click(label());
    expect(stageTransform(container)).toBe(`translate(-50%, -50%) scale(${MAP_ZOOM.min})`);
  });

  it("expands to the whole row with the bar, and folds back", () => {
    render(mount());
    const frame = document.querySelector(".map-frame") as HTMLElement;
    const expanded = () => frame.dataset.mapExpanded === "true";
    const toggle = () => screen.getByRole("button", { name: expanded() ? "⤡ Свернуть карту" : "⤢ На всю ширину" });
    expect(frame).toHaveAttribute("data-map-expanded", "false");
    expect(toggle()).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(toggle());
    expect(frame).toHaveAttribute("data-map-expanded", "true");
    expect(toggle()).toHaveAttribute("aria-pressed", "true");
    const bar = within(frame.querySelector(".map-expanded-hud") as HTMLElement);
    expect(bar.getByText("◆ Доступна для вылазки")).toBeInTheDocument();
    expect(bar.getByText("Заброшенная весь")).toBeInTheDocument();
    expect(bar.getByRole("button", { name: "К вылазке (5 Сил)" })).toBeEnabled();
    fireEvent.click(toggle());
    expect(frame).toHaveAttribute("data-map-expanded", "false");
  });

  it("shows the list instead of the field in a narrow column", () => {
    const { container } = render(mount({ width: 512 }));
    const frame = document.querySelector(".map-frame") as HTMLElement;
    expect(frame).toHaveAttribute("data-map-mode", "list");
    expect(container.querySelector(".map-canvas")).toBeNull();
    expect(screen.queryByRole("group", { name: "Масштаб карты" })).toBeNull();
    const list = screen.getByRole("list", { name: "Точки пути" });
    fireEvent.click(within(list).getByRole("button", { name: /Поле/ }));
    expect(within(list).getByRole("button", { name: /Поле/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Позже" })).toBeDisabled();
  });

  it("shrinks the field to a column between the list and the full size", () => {
    const { container } = render(mount({ width: 560 }));
    const canvas = container.querySelector(".map-canvas") as HTMLElement;
    expect(canvas.style.height).toBe(`${Math.round(MAP_STAGE.h * mapFit(560))}px`);
    expect(stageTransform(container)).toBe(
      `translate(-50%, -50%) scale(${Math.round(mapFit(560) * 1e6) / 1e6})`,
    );
  });
});
