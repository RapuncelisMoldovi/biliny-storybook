import { DivineSparkles } from "../rarity/divine-sparkles";
import type { Rarity } from "../rarity/rarity";
import "./bag-cell.css";

export type BagCellProps = {
  /** Names the item, or «Пустая ячейка» for an empty slot. */
  label: string;
  filled?: boolean;
  rarity?: Rarity;
  /** Category dot colour: меч, броня, зелье, прочее. */
  category?: "weapon" | "armor" | "potion" | "misc";
  glyph?: string;
  onClick?: () => void;
};

/** 44 px square with an 8 px gutter. The border carries rarity; the corner dot carries category. */
export function BagCell({ label, filled = false, rarity = "common", category = "misc", glyph, onClick }: BagCellProps) {
  return (
    <button
      type="button"
      className={["bag-cell", filled ? "bag-cell--filled" : "", filled ? `bag-cell--${rarity}` : ""].filter(Boolean).join(" ")}
      aria-label={label}
      onClick={onClick}
    >
      {filled && rarity === "divine" ? <DivineSparkles /> : null}
      {filled ? (
        <>
          <span className={`bag-cell__dot bag-cell__dot--${category}`} aria-hidden="true" />
          <span className="bag-cell__glyph" aria-hidden="true">
            {glyph ?? "◆"}
          </span>
        </>
      ) : null}
    </button>
  );
}
