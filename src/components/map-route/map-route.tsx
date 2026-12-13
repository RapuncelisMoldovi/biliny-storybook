import "./map-route.css";

export type MapRouteTone = "open" | "closed";

export type MapRouteProps = {
  /** Gold when the place can be visited, muted when it is locked or later. */
  tone?: MapRouteTone;
};

/** The dashed preview from the hero's point to the chosen place. Not the map itself. */
export function MapRoute({ tone = "open" }: MapRouteProps) {
  const label = tone === "open" ? "Маршрут к доступной точке" : "Маршрут к закрытой точке";
  const d = "M8 48 C 48 48, 56 16, 88 20 S 128 48, 152 16";
  return (
    <svg className={`map-route map-route--${tone}`} viewBox="0 0 160 64" role="img" aria-label={label}>
      <path className="map-route__casing" d={d} />
      <path className="map-route__line" d={d} />
    </svg>
  );
}
