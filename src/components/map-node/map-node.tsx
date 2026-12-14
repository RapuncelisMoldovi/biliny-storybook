import type { CSSProperties } from "react";
import { LaterGlyph, LockGlyph } from "./map-glyphs";
import "./map-node.css";

export type MapNodeState = "idle" | "current" | "selected" | "locked" | "later";

export type MapNodeProps = {
  name: string;
  /** The cell picture: one of `HEX_ART`, shown whole and masked to the hexagon. */
  art: string;
  /** The second plate line: «ты здесь», «6-й уровень» or «позже». */
  sub?: string;
  /** What a screen reader hears after the name. Defaults to the status phrase or `sub`. */
  spoken?: string;
  /** Prototype cell: open, the hero's current point, the selected point, locked, or later. */
  state?: MapNodeState;
  /**
   * The chosen cell. Independent of `state`, so the hero's current point can also be selected.
   * `state="selected"` already marks the cell.
   */
  selected?: boolean;
  /** Paints the hover ring and the brightened picture, for a story where the pointer is not on the cell. */
  raised?: boolean;
  /** Places the cell inside a field, in stage pixels. */
  style?: CSSProperties;
  onClick?: () => void;
};

/** Cell geometry of the Заречье field. The numbers belong to the game's free-map design note. */
export const HEX = Object.freeze({
  w: 84, // cell box on the 1440 layout; the picture is authored at 2x
  h: 96,
  pitchX: 88, // centre distance between neighbouring columns
  pitchY: 76, // centre distance between neighbouring rows
  ringGrow: 4, // how far the state ring stands off a cell
  ringPad: 8, // room the ring svg keeps around its cell
});

/** Vertices of the pointy-top hexagon that fills the cell box, grown by `grow` px. */
export function hexPoints(grow: number): string {
  const r = HEX.h / 2 + grow;
  const halfW = HEX.w / 2 + (grow * Math.sqrt(3)) / 2;
  const cx = HEX.w / 2;
  const cy = HEX.h / 2;
  const vertices: Array<[number, number]> = [
    [cx, cy - r],
    [cx + halfW, cy - r / 2],
    [cx + halfW, cy + r / 2],
    [cx, cy + r],
    [cx - halfW, cy + r / 2],
    [cx - halfW, cy - r / 2],
  ];
  return vertices.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
}

/** The box the ring svg keeps around its cell, as a viewBox string. */
export const HEX_RING_BOX = `${-HEX.ringPad} ${-HEX.ringPad} ${HEX.w + HEX.ringPad * 2} ${HEX.h + HEX.ringPad * 2}`;

/** The status a cell names: on its plate, in a list and to assistive technology. */
export function mapNodeStatus(node: Pick<MapNodeProps, "state" | "sub" | "spoken">): string {
  if (node.spoken) return node.spoken;
  if (node.state === "current") return "ты здесь";
  if (node.state === "locked" || node.state === "later") return node.sub ?? "";
  return "доступна для вылазки";
}

/** What the cell is called for assistive technology: the name, then its status. */
export function mapNodeSpoken(node: Pick<MapNodeProps, "name" | "state" | "sub" | "spoken">): string {
  const status = mapNodeStatus(node);
  return status ? `${node.name}. ${status}` : node.name;
}

/**
 * One destination of the Заречье hex field, as in the prototype: a button clipped to
 * the hexagon (so the hit area is the cell) followed by its mark. The mark draws outside
 * the clip: the state rings and the name plate. It never takes input.
 */
export function MapNode({
  name,
  art,
  sub,
  spoken,
  state = "idle",
  selected = false,
  raised = false,
  style,
  onClick,
}: MapNodeProps) {
  const chosen = selected || state === "selected";
  const closed = state === "locked" || state === "later";
  const className = ["hex-node", closed ? `is-${state}` : "", raised ? "is-hover" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <button
        type="button"
        className={className}
        style={style}
        aria-pressed={chosen}
        aria-current={state === "current" ? "location" : undefined}
        onClick={onClick}
      >
        <span className="hex-pic" aria-hidden="true" style={{ backgroundImage: `url("${art}")` }} />
        <span className="sr-only">{mapNodeSpoken({ name, state, sub, spoken })}</span>
      </button>
      <div className="hex-mark" aria-hidden="true" style={style}>
        <svg className="hex-mark-ring" viewBox={HEX_RING_BOX} focusable="false">
          <polygon className="hex-ring hex-ring--outer" points={hexPoints(HEX.ringGrow)} />
          <polygon className="hex-ring hex-ring--inner" points={hexPoints(0)} />
        </svg>
        <span className="hex-plate">
          <span className="hex-plate-name">
            {state === "locked" ? <LockGlyph /> : null}
            {state === "later" ? <LaterGlyph /> : null}
            {name}
          </span>
          {sub ? <small className="hex-plate-sub">{sub}</small> : null}
        </span>
      </div>
    </>
  );
}
