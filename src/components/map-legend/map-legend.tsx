import "./map-legend.css";

const MARKS = [
  { mark: "◈", label: "текущая точка", tone: "current" },
  { mark: "◆", label: "вылазка", tone: "open" },
  { mark: "◇", label: "будущая точка", tone: "later" },
] as const;

/** The three marks in the corner of the Заречье map. */
export function MapLegend() {
  return (
    <ul className="map-legend">
      {MARKS.map((item) => (
        <li key={item.tone}>
          <span className={`map-legend__mark map-legend__mark--${item.tone}`} aria-hidden="true">
            {item.mark}
          </span>
          {item.label}
        </li>
      ))}
    </ul>
  );
}
