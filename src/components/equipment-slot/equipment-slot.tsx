import { DivineSparkles } from "../rarity/divine-sparkles";
import type { Rarity } from "../rarity/rarity";
import "./equipment-slot.css";

export type EquipmentSlotProps = {
  /** Names the slot: «Оружие», «Перчатки». */
  slotName: string;
  /** Empty slots keep their caption and a dashed border. */
  empty?: boolean;
  itemName?: string;
  rarity?: Rarity;
  /** Short glyph standing in for the item icon. */
  glyph?: string;
};

/**
 * 56 px square on an 84 px step with the caption 4 px below. Rarity is the border
 * colour itself — no badge sits inside the slot.
 */
export function EquipmentSlot({ slotName, empty = false, itemName, rarity = "common", glyph }: EquipmentSlotProps) {
  return (
    <div className="equip">
      <button
        type="button"
        className={`equip__slot equip__slot--${empty ? "empty" : rarity}`}
        aria-label={empty ? `${slotName}: пусто` : `${slotName}: ${itemName ?? "предмет"}`}
        data-rarity={empty ? undefined : rarity}
      >
        {!empty && rarity === "divine" ? <DivineSparkles /> : null}
        {!empty ? (
          <span className="equip__glyph" aria-hidden="true">
            {glyph ?? "◆"}
          </span>
        ) : null}
      </button>
      <span className="equip__caption">{slotName}</span>
    </div>
  );
}
