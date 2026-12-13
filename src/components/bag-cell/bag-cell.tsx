import { GEAR_ART, type GearArt } from "../../assets/gear";
import { DivineSparkles } from "../rarity/divine-sparkles";
import type { Rarity } from "../rarity/rarity";
import "./bag-cell.css";

export type BagCellProps = {
  /** Names the item, or «Пустая ячейка» for an empty slot. */
  label: string;
  filled?: boolean;
  rarity?: Rarity;
  /** Which painted item silhouette to show. */
  art?: GearArt;
  glyph?: string;
  /** The prototype pulse when an empty equipment slot points at this item. */
  recommended?: boolean;
  onClick?: () => void;
};

/**
 * 44 px square. The border and the diamond pip carry rarity, and a filled cell
 * shows the painted item. Recommended pulses until the player equips it.
 */
export function BagCell({
  label,
  filled = false,
  rarity = "common",
  art,
  glyph,
  recommended = false,
  onClick,
}: BagCellProps) {
  const className = [
    "bag-cell",
    filled ? "bag-cell--filled" : "",
    filled ? `bag-cell--${rarity}` : "",
    recommended ? "bag-cell--recommended" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={className}
      aria-label={recommended ? `${label}, рекомендуется` : label}
      onClick={onClick}
    >
      {filled && rarity === "divine" ? <DivineSparkles /> : null}
      {filled ? (
        art ? (
          <img className="bag-cell__art" src={GEAR_ART[art]} alt="" aria-hidden="true" />
        ) : (
          <span className="bag-cell__glyph" aria-hidden="true">
            {glyph ?? "◆"}
          </span>
        )
      ) : null}
    </button>
  );
}
