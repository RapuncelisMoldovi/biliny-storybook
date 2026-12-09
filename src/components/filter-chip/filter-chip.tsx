import type { ReactNode } from "react";
import "./filter-chip.css";

export type FilterChipProps = {
  children: ReactNode;
  /** `aria-pressed` state; a filter is a toggle, not a link. */
  pressed?: boolean;
  /** Number of matching items, shown after the label. */
  count?: number;
  onClick?: () => void;
};

/** A bag category filter: 12 px text, radius 999, gold when active. */
export function FilterChip({ children, pressed = false, count, onClick }: FilterChipProps) {
  return (
    <button type="button" className="filter-chip" aria-pressed={pressed} onClick={onClick}>
      {children}
      {typeof count === "number" ? <span className="filter-chip__count num">{count}</span> : null}
    </button>
  );
}
