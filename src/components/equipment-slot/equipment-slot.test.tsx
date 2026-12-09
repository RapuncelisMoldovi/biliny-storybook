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
    render(<EquipmentSlot slotName="Щит" empty />);
    expect(screen.getByRole("button", { name: "Щит: пусто" })).toBeInTheDocument();
  });

  it("puts three motes of dust inside a divine frame, and nowhere else", () => {
    const { rerender } = render(<EquipmentSlot slotName="Амулет" itemName="Оберег Сварога" rarity="divine" />);
    expect(document.querySelectorAll(".divine-sparkles i")).toHaveLength(3);

    rerender(<EquipmentSlot slotName="Амулет" itemName="Оберег" rarity="epic" />);
    expect(document.querySelector(".divine-sparkles")).toBeNull();
  });
});
