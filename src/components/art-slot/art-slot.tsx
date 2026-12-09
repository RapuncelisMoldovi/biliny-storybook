import type { CSSProperties, ReactNode } from "react";
import "./art-slot.css";

export type ArtSlotProps = {
  /** Stable art id from the art plan: `class_ratnik`, `enemy_upyr`, `loc_ves`. */
  id: string;
  width: number;
  height: number;
  /** What a screen reader hears. Decorative slots pass an empty label. */
  label?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/**
 * A placeholder with the slot id and the real size, so layout is wrong on purpose
 * rather than by accident. The toolbar can outline every slot and print its id.
 */
export function ArtSlot({ id, width, height, label, className, style, children }: ArtSlotProps) {
  return (
    <div
      className={["art-slot", className].filter(Boolean).join(" ")}
      data-slot={`${id} · ${width}×${height}`}
      style={{ width, height, ...style }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children ?? (
        <span className="art-slot__label">
          {id}
          <br />
          {width}×{height}
        </span>
      )}
    </div>
  );
}
