import type { ReactNode } from "react";
import "./resource-pill.css";

export type ResourcePillProps = {
  /** Small capitalised label: «Силы», «Сребро», «ур.». */
  label: string;
  /** The number itself; tabular figures, never a computed value. */
  value?: ReactNode;
  /** Optional inline bar, as on the forces pill. */
  children?: ReactNode;
};

/** A compact header readout: label, optional bar, value. */
export function ResourcePill({ label, value, children }: ResourcePillProps) {
  return (
    <span className="resource-pill">
      <span className="cap">{label}</span>
      {children}
      {value ? <b className="num">{value}</b> : null}
    </span>
  );
}
