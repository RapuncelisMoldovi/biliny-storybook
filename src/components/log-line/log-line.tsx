import type { ReactNode } from "react";
import "./log-line.css";

export type LogTone = "neutral" | "bad" | "good" | "prayer";

export type LogLineProps = {
  /** Round number, or undefined for advice lines. */
  round?: number;
  tone?: LogTone;
  children: ReactNode;
};

/** One combat log line: 12 px mono, numbers bold, the tone changes the colour. */
export function LogLine({ round, tone = "neutral", children }: LogLineProps) {
  return (
    <p className={`log-line log-line--${tone}`}>
      {typeof round === "number" ? <span className="log-line__round">Р{round}</span> : null}
      <span>{children}</span>
    </p>
  );
}
