import "./bar.css";

export type BarKind = "hp" | "sp" | "xp" | "forces";
export type BarSize = "sm" | "md" | "lg";

export type BarProps = {
  /** Which resource the fill belongs to; the fill colour is never passed by hand. */
  kind?: BarKind;
  value: number;
  max: number;
  /** Accessible name. Defaults to «значение из максимума». */
  label?: string;
  size?: BarSize;
};

/** A 10 px track with a 5 px radius. Presentational: the caller owns the numbers. */
export function Bar({ kind = "hp", value, max, label, size = "md" }: BarProps) {
  const safeMax = max > 0 ? max : 1;
  const percent = Math.max(0, Math.min(100, (value / safeMax) * 100));

  return (
    <div
      className={`bar bar--${kind} bar--${size}`}
      role="img"
      aria-label={label ?? `${value} из ${max}`}
    >
      <i style={{ width: `${percent}%` }} />
    </div>
  );
}
