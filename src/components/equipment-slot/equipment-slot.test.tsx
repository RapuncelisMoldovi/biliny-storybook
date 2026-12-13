import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EquipmentSlot } from "./equipment-slot";

describe("EquipmentSlot", () => {
  it("carries rarity as the frame colour class, not an inner badge", () => {
    render(<EquipmentSlot slotName="Оружие" itemName="Клинок Перуна" rarity="legendary" />);
    const slot = screen.getByRole("button", { name: "Оружие: Клинок Перуна" });
    expect(slot).toHaveClass("equip__slot", "equip__slot--legendary");
    expect(slot).toHaveAttribute("data-rarity", "legendary");
    expect(slot.querySelector(".rarity-frame")).toBeNull();
  });

  it("names the empty slot instead of leaving an unlabelled square", () => {
    render(<EquipmentSlot slotName="Оберег" empty />);
    expect(screen.getByRole("button", { name: "Оберег: пусто" })).toBeInTheDocument();
  });

  it("shows the same silhouette filled and dimmed when empty", () => {
    const { rerender } = render(<EquipmentSlot slotName="Оружие" itemName="Меч зари" rarity="divine" art="weapon" />);
    expect(document.querySelector(".equip__art")).not.toHaveClass("equip__art--empty");

    rerender(<EquipmentSlot slotName="Оружие" empty art="weapon" />);
    expect(document.querySelector(".equip__art")).toHaveClass("equip__art--empty");
  });

  it("marks the selected empty slot with the gold frame and caption", () => {
    render(<EquipmentSlot slotName="Оружие" empty art="weapon" selected />);
    const slot = screen.getByRole("button", { name: "Оружие: пусто" });
    expect(slot).toHaveClass("equip__slot--empty", "equip__slot--selected");
    expect(slot).toHaveAttribute("aria-pressed", "true");
    expect(document.querySelector(".equip__caption--selected")).toHaveTextContent("Оружие");
  });

  it("marks a divine slot with the prototype frame class, and only that slot", () => {
    const { rerender } = render(<EquipmentSlot slotName="Амулет" itemName="Оберег Сварога" rarity="divine" />);
    expect(screen.getByRole("button", { name: "Амулет: Оберег Сварога" })).toHaveClass("equip__slot--divine");
    expect(document.querySelector(".divine-sparkles")).toBeInTheDocument();

    rerender(<EquipmentSlot slotName="Амулет" itemName="Оберег" rarity="epic" />);
    expect(document.querySelector(".divine-sparkles")).toBeNull();
    expect(screen.getByRole("button", { name: "Амулет: Оберег" })).toHaveClass("equip__slot--epic");
    expect(screen.getByRole("button", { name: "Амулет: Оберег" })).not.toHaveClass("equip__slot--divine");
  });
});
