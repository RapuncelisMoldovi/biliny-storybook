import "./map-node.css";

export type MapNodeState = "idle" | "current" | "selected" | "locked" | "later";

export type MapNodeProps = {
  name: string;
  sub?: string;
  /** Prototype pin: idle, the hero's current point, the selected point, locked, or later. */
  state?: MapNodeState;
  glyph?: string;
};

/** Diamond pin from the Заречье map. The label sits under the pin. */
export function MapNode({ name, sub, state = "idle", glyph = "◆" }: MapNodeProps) {
  return (
    <button type="button" className={`map-pin map-pin--${state}`} aria-current={state === "current" ? "true" : undefined}>
      <span className="map-pin__diamond" aria-hidden="true">
        <span>{glyph}</span>
      </span>
      <span className="map-pin__name">{name}</span>
      {sub ? <span className="map-pin__sub">{sub}</span> : null}
    </button>
  );
}
