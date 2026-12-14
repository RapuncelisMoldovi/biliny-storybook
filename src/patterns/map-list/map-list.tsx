import { HEX_RING_BOX, hexPoints, mapNodeStatus, type MapNodeState } from "../../components/map-node/map-node";
import "./map-list.css";

export type MapPlaceStatus = "available" | "locked" | "later";

/** One destination of the Заречье field: where it stands, whether it can be entered, and why not. */
export type MapPlace = {
  id: string;
  name: string;
  /** The cell of the field this place stands on, counted from the top-left corner. */
  col: number;
  row: number;
  status: MapPlaceStatus;
  /** The second plate line: «ты здесь» for the hero's point, «6-й уровень» or «позже» for a closed cell. */
  sub?: string;
  /** The whole reason a closed cell names to a screen reader. */
  reason?: string;
  /** What the only action of an open place is called. */
  action?: string;
};

export type MapListProps = {
  places: readonly MapPlace[];
  /** Where the hero stands; its row says so and comes first. */
  origin: string;
  selected?: string;
  onSelect?: (id: string) => void;
};

const RANK: Record<MapPlaceStatus, number> = { available: 0, locked: 1, later: 2 };

/** The hero's point first, then the open places, the locked ones and the future ones. */
export function mapListOrder(places: readonly MapPlace[], origin: string): readonly MapPlace[] {
  return [...places].sort(
    (a, b) =>
      Number(b.id === origin) - Number(a.id === origin) ||
      RANK[a.status] - RANK[b.status] ||
      a.row - b.row ||
      a.col - b.col,
  );
}

/** The cell state of a place: the hero's point, an open cell, locked, or later. */
export function mapNodeState(place: Pick<MapPlace, "id" | "status">, origin: string): MapNodeState {
  if (place.id === origin) return "current";
  return place.status === "available" ? "idle" : place.status;
}

/** The status line under a name. A closed place names its whole reason. */
export function mapNodeLine(place: MapPlace, origin: string): string {
  return mapNodeStatus({
    state: mapNodeState(place, origin),
    sub: place.sub,
    spoken: place.reason?.toLowerCase(),
  });
}

/**
 * A frame too narrow for the hex field lists the same destinations with the same
 * states: the current one first, then the open ones. Each row is one large target.
 */
export function MapList({ places, origin, selected, onSelect }: MapListProps) {
  return (
    <ul className="map-list" aria-label="Точки пути">
      {mapListOrder(places, origin).map((place) => {
        const state = mapNodeState(place, origin);
        const closed = state === "locked" || state === "later";
        return (
          <li key={place.id}>
            <button
              type="button"
              className={`map-list-item${closed ? ` is-${state}` : ""}`}
              aria-pressed={place.id === selected}
              aria-current={state === "current" ? "location" : undefined}
              onClick={() => onSelect?.(place.id)}
            >
              <svg className="map-list-glyph" viewBox={HEX_RING_BOX} aria-hidden="true" focusable="false">
                <polygon points={hexPoints(0)} />
              </svg>
              <span className="map-list-text">
                <span className="map-list-name">{place.name}</span>
                <span className="map-list-sub">{mapNodeLine(place, origin)}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
