import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { derived, stats } from "../../fixtures";
import { StatBlock } from "./stat-block";

const ready = { costGold: 1, spentPoints: 2, canRespec: true, reason: null };

describe("StatBlock respec states", () => {
  it("shows the price and asks for confirmation instead of resetting immediately", () => {
    const onRespec = vi.fn();
    render(<StatBlock stats={stats} derived={derived} respec={ready} onRespec={onRespec} />);
    fireEvent.click(screen.getByRole("button", { name: "Сбросить характеристики — 1 зл." }));
    expect(onRespec).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Вернуть вложенные очки: 2. Цена сброса: 1 зл.")).toBeNull();
  });

  it("renders the inline confirmation with the points that will return", () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    render(
      <StatBlock
        stats={stats}
        derived={derived}
        respec={{ ...ready, confirming: true }}
        onRespec={onConfirm}
        onRespecCancel={onCancel}
      />,
    );
    expect(screen.getByText("Вернуть вложенные очки: 2. Цена сброса: 1 зл.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Подтвердить сброс" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Отмена" }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("explains why respec is unavailable instead of showing a dead button", () => {
    render(
      <StatBlock
        stats={stats}
        derived={derived}
        respec={{ costGold: 1, spentPoints: 0, canRespec: false, reason: "Сбрасывать нечего: все характеристики базовые." }}
      />,
    );
    expect(screen.getByText("Сбрасывать нечего: все характеристики базовые.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Сбросить характеристики/ })).toBeNull();
  });

  it("shows insufficient silver as the reason", () => {
    render(
      <StatBlock
        stats={stats}
        derived={derived}
        respec={{ costGold: 1, spentPoints: 2, canRespec: false, reason: "Не хватает серебра для сброса характеристик." }}
      />,
    );
    expect(screen.getByText("Не хватает серебра для сброса характеристик.")).toBeInTheDocument();
  });
});
