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
  /** The gold ring the hero sheet puts on the recommended item. */
  recommended?: boolean;
  onClick?: () => void;
};

/**
 * 44 px square with an 8 px gutter. A filled cell carries a 2 px rarity frame and a
 * 32 px item image; an empty cell keeps the 1 px muted frame. Recommended adds the
 * gold ring, never a second badge.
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
