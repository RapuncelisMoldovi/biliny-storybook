import type { ReactNode } from "react";
import "./panel.css";

export type PanelProps = {
  children?: ReactNode;
  className?: string;
  /** Renders the accessible name of the region. */
  label?: string;
};

/** The base surface: `--panel` fill, 1 px `--line`, radius 8. No padding by default. */
export function Panel({ children, className, label }: PanelProps) {
  return (
    <section className={["panel", className].filter(Boolean).join(" ")} aria-label={label}>
      {children}
    </section>
  );
}
