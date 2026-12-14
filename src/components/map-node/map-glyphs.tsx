/** Drawn interface glyphs of the map. The prototype draws them too; no emoji as icons. */
import "./map-glyphs.css";

/** A closed cell: the level requirement is not met yet. */
export function LockGlyph() {
  return (
    <svg className="hex-ico" viewBox="0 0 12 12" focusable="false" aria-hidden="true">
      <rect x="2.5" y="5" width="7" height="5.5" rx="1" fill="currentColor" />
      <path d="M4.2 5V3.6a1.8 1.8 0 0 1 3.6 0V5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** A future cell: its screen comes later. */
export function LaterGlyph() {
  return (
    <svg className="hex-ico" viewBox="0 0 12 12" focusable="false" aria-hidden="true">
      <path
        d="M6 1.2 10.8 6 6 10.8 1.2 6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="2 1.6"
      />
    </svg>
  );
}
