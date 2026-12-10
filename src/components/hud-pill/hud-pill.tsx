import type { ReactNode } from "react";
import "./hud-pill.css";

export type HudPillProps = {
  label: string;
  value: ReactNode;
};

/** A square resource plaque in the top bar: Силы, сребро, уровень. */
export function HudPill({ label, value }: HudPillProps) {
  return (
    <div className="hud-pill">
      <span className="hud-pill__label">{label}</span>
      <b className="num">{value}</b>
    </div>
  );
}
