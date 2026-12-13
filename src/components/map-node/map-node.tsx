import "./map-node.css";

export type MapNodeState = "idle" | "current" | "selected" | "locked" | "later";

export type MapNodeProps = {
  name: string;
  sub?: string;
  /** Prototype pin: idle, the hero's current point, the selected point, locked, or later. */
  state?: MapNodeState;
  /**
   * The chosen pin. Independent of `state`, so the hero's current point can also be selected.
   * `state="selected"` already marks the pin.
   */
  selected?: boolean;
  /** Paints the raised hover, for the story where the pointer is not on the pin. */
  raised?: boolean;
  glyph?: string;
};

/** Diamond pin from the Заречье map. The label sits under the pin. */
export function MapNode({ name, sub, state = "idle", selected = false, raised = false, glyph = "◆" }: MapNodeProps) {
  const chosen = selected || state === "selected";
  const className = [
    "map-pin",
    `map-pin--${state}`,
    chosen ? "map-pin--selected" : "",
    raised ? "is-hover" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" className={className} aria-current={state === "current" ? "true" : undefined}>
      <span className="map-pin__diamond" aria-hidden="true">
        <span>{glyph}</span>
      </span>
      <span className="map-pin__label">
        <span className="map-pin__name">{name}</span>
        {sub ? <span className="map-pin__sub">{sub}</span> : null}
      </span>
    </button>
  );
}
