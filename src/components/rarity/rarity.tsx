import "./rarity.css";

export type Rarity = "common" | "solid" | "rare" | "epic" | "legendary" | "divine";

export const RARITIES: Record<Rarity, { name: string; multiplier: string }> = {
  common: { name: "Обычная", multiplier: "×1.0" },
  solid: { name: "Добротная", multiplier: "×1.15" },
  rare: { name: "Редкая", multiplier: "×1.3" },
  epic: { name: "Эпическая", multiplier: "×1.45" },
  legendary: { name: "Легендарная", multiplier: "×1.6" },
  divine: { name: "Божественная", multiplier: "×1.8" },
};

export type RarityBadgeProps = {
  rarity: Rarity;
  /** Shows the Russian tier name next to the shape. */
  withLabel?: boolean;
  /** Badge size: the 8 px slot marker or the 12 px inline marker. */
  size?: "sm" | "md";
};

/**
 * Shape carries the tier: outline square, filled square, diamond, ringed diamond,
 * glowing diamond, diamond with an inner dot. Colour alone is never the signal.
 */
export function RarityBadge({ rarity, withLabel = false, size = "sm" }: RarityBadgeProps) {
  return (
    <span className="rarity">
      <i
        className={`rarity__shape rarity__shape--${rarity} rarity__shape--${size}`}
        role="img"
        aria-label={withLabel ? undefined : RARITIES[rarity].name}
      />
      {withLabel ? <span className="rarity__label">{RARITIES[rarity].name}</span> : null}
    </span>
  );
}
