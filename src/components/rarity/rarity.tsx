import type { CSSProperties, ReactNode } from "react";
import { DivineSparkles } from "./divine-sparkles";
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

export type RarityFrameProps = {
  rarity: Rarity;
  /** Square size in pixels; 56 is the equipment slot, 44 the bag cell. */
  size?: number;
  /** Frame corner radius; defaults to the panel radius. */
  radius?: number;
  /** Accessible name. Omit for a decorative frame. */
  label?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/**
 * Rarity lives in the frame colour, not in a badge inside it. The divine tier adds
 * a slow travelling light on the border, three motes of dust and a single star —
 * all CSS, all off under reduced motion.
 */
export function RarityFrame({ rarity, size = 56, radius = 8, label, className, style, children }: RarityFrameProps) {
  return (
    <span
      className={["rarity-frame", `rarity-frame--${rarity}`, className].filter(Boolean).join(" ")}
      style={{ width: size, height: size, borderRadius: radius, ...style }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {rarity === "divine" ? <DivineSparkles /> : null}
      {children}
    </span>
  );
}
