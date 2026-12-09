import { GEAR_ART, type GearArt } from "../../assets/gear";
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
  /** Short glyph standing in for the item icon when no art is passed. */
  glyph?: string;
  /** Which painted silhouette to show, filled or dimmed when empty. */
  art?: GearArt;
  /** The player picked this empty slot to see a recommendation. */
  selected?: boolean;
};

/**
 * 56 px square on an 84 px step with the caption 4 px below. Rarity is the border
 * colour itself — no badge sits inside the slot. An empty slot shows the same
 * silhouette at 70% opacity, 30% grayscale and 1.15 brightness.
 */
export function EquipmentSlot({
  slotName,
  empty = false,
  itemName,
  rarity = "common",
  glyph,
  art,
  selected = false,
}: EquipmentSlotProps) {
  const className = [
    "equip__slot",
    empty ? "equip__slot--empty" : `equip__slot--${rarity}`,
    selected ? "equip__slot--selected" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="equip">
      <button
        type="button"
        className={className}
        aria-label={empty ? `${slotName}: пусто` : `${slotName}: ${itemName ?? "предмет"}`}
        aria-pressed={selected ? true : undefined}
        data-rarity={empty ? undefined : rarity}
      >
        {!empty && rarity === "divine" ? <DivineSparkles /> : null}
        {art ? (
          <img
            className={empty ? "equip__art equip__art--empty" : "equip__art"}
            src={GEAR_ART[art]}
            alt=""
            aria-hidden="true"
          />
        ) : !empty ? (
          <span className="equip__glyph" aria-hidden="true">
            {glyph ?? "◆"}
          </span>
        ) : null}
      </button>
      <span className={selected ? "equip__caption equip__caption--selected" : "equip__caption"}>{slotName}</span>
    </div>
  );
}
