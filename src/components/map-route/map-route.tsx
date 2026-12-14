import { HEX } from "../map-node/map-node";
import "./map-route.css";

export type MapRouteTone = "open" | "closed";

/** The two ends of the line, in the pixels of the owner. */
export type MapRouteEnds = { x1: number; y1: number; x2: number; y2: number };

export type MapRouteProps = {
  /** Gold when the place can be visited, muted when it is locked or later. */
  tone?: MapRouteTone;
  /** The two ends of the line. Default: the sample line between two neighbouring cells. */
  ends?: MapRouteEnds;
  /** Inside the hex field: no label and no size of its own. The field places the line. */
  embedded?: boolean;
};

/**
 * The dashed preview from the hero's cell to the one being inspected, a straight line
 * from the centre of one cell to the centre of the other. Not the field itself.
 */
export function MapRoute({ tone = "open", ends, embedded = false }: MapRouteProps) {
  // From the centre of Острог to the centre of a neighbour: one and a half column
  // pitches to the right, one row up.
  const line = ends ?? { x1: 0, y1: HEX.pitchY, x2: HEX.pitchX * 1.5, y2: 0 };

  if (embedded) {
    return (
      <svg className={`map-route map-route--${tone} map-route--embedded`} aria-hidden="true" focusable="false">
        <line className="map-route__casing" {...line} />
        <line className="map-route__line" {...line} />
      </svg>
    );
  }

  const label = tone === "open" ? "Маршрут к доступной точке" : "Маршрут к закрытой точке";
  return (
    <svg
      className={`map-route map-route--${tone}`}
      viewBox={`0 0 ${line.x2} ${line.y1}`}
      role="img"
      aria-label={label}
    >
      <line className="map-route__casing" {...line} />
      <line className="map-route__line" {...line} />
    </svg>
  );
}
