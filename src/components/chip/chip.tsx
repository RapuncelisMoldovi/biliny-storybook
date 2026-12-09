import type { ReactNode } from "react";
import "./chip.css";

export type ChipTone = "neutral" | "green" | "blue" | "blood" | "gold";

export type ChipProps = {
  children: ReactNode;
  /** Text colour follows the tone; the dot carries the same meaning in shape. */
  tone?: ChipTone;
  /** Shows the 8 px status dot. */
  dot?: boolean;
};

/** A pill of status text: radius 999, padding 4 12, 12 px. */
export function Chip({ children, tone = "neutral", dot = false }: ChipProps) {
  return (
    <span className={`chip chip--${tone}`}>
      {dot ? <i className="chip__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
