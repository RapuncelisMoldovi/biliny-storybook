import "./back-link.css";

export type BackLinkProps = {
  href: string;
  /** Names the destination, not the glyph: «Вернуться на карту». */
  label: string;
  /** Extra context for a mouse user; never the only label. */
  title?: string;
  /** Combat treats leaving as an action, so the control says so. */
  retreat?: boolean;
};

/**
 * Back is a link, not a button: Ctrl-click and middle-click keep working.
 * It lives in the top bar, leading edge, 36×36, and returns exactly one level.
 */
export function BackLink({ href, label, title, retreat = false }: BackLinkProps) {
  return (
    <a className="back-link" href={href} aria-label={label} title={title ?? label} data-retreat={retreat || undefined}>
      <span aria-hidden="true">←</span>
    </a>
  );
}
