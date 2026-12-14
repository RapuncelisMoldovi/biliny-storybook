import { HEX, hexPoints } from "../map-node/map-node";
import "./map-legend.css";

const MARKS = [
  { label: "ты здесь", tone: "current" },
  { label: "вылазка", tone: "open" },
  { label: "закрыта или позже", tone: "closed" },
] as const;

/** The three cell states named under the Заречье hex field. */
export function MapLegend() {
  return (
    <ul className="map-legend">
      {MARKS.map((item) => (
        <li key={item.tone}>
          <svg className="map-legend__glyph" viewBox={`0 0 ${HEX.w} ${HEX.h}`} aria-hidden="true" focusable="false">
            <polygon className={`map-legend__hex map-legend__hex--${item.tone}`} points={hexPoints(-4)} />
          </svg>
          {item.label}
        </li>
      ))}
    </ul>
  );
}
