import type { CSSProperties, ReactNode } from "react";
import "./art-slot.css";

export type ArtSlotProps = {
  /** Stable art id from the art plan: `class_ratnik`, `enemy_upyr`, `loc_ves`. */
  id: string;
  width: number;
  height: number;
  /** What a screen reader hears. Decorative slots pass an empty label. */
  label?: string;
  /** Real illustration. Omit it and the slot shows the id and size placeholder. */
  src?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/**
 * A named slot with a fixed size. With `src` it shows the real illustration; without
 * it the slot prints the id and size so a missing asset is obvious rather than silent.
 */
export function ArtSlot({ id, width, height, label, src, className, style, children }: ArtSlotProps) {
  return (
    <div
      className={["art-slot", className].filter(Boolean).join(" ")}
      data-slot={`${id} · ${width}×${height}`}
      style={{ width, height, ...style }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {src ? (
        <img className="art-slot__image" src={src} alt="" aria-hidden="true" />
      ) : (
        (children ?? (
          <span className="art-slot__label">
            {id}
            <br />
            {width}×{height}
          </span>
        ))
      )}
    </div>
  );
}
