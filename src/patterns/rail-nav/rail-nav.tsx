import "./rail-nav.css";

export type RailNavItem = {
  key: string;
  label: string;
  /** Real links where the section exists; a disabled row carries `note` instead. */
  href?: string;
  current?: boolean;
  note?: string;
};

export type RailNavProps = {
  items: RailNavItem[];
  label?: string;
};

/**
 * The section list inside the map's rail. One list, no second menu: the current row is a
 * link that leads back, a section without a screen is `aria-disabled` with its reason on
 * the right, never a dead link.
 */
export function RailNav({ items, label = "Разделы игры" }: RailNavProps) {
  return (
    <nav className="rail-nav" aria-label={label}>
      <div className="cap rail-nav__cap">Разделы</div>
      {items.map((item) =>
        item.note ? (
          <span key={item.key} className="rail-nav__item" aria-disabled="true">
            {item.label}
            <span className="rail-nav__note">{item.note}</span>
          </span>
        ) : (
          <a
            key={item.key}
            className="rail-nav__item"
            href={item.href ?? `#${item.key}`}
            aria-current={item.current ? "page" : undefined}
          >
            {item.label}
          </a>
        ),
      )}
    </nav>
  );
}
