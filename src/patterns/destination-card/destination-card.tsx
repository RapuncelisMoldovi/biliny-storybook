import { useId } from "react";
import { Button } from "../../components/button/button";
import { KnotDivider } from "../../components/knot-divider/knot-divider";
import { LockGlyph } from "../../components/map-node/map-glyphs";
import "../../components/panel/panel.css";
import "./destination-card.css";

export type DestinationFact = { label: string; value: string };

export type DestinationKind = "available" | "current" | "locked" | "later";

export type DestinationAction = {
  label: string;
  /** A real link when the action navigates; a button otherwise. */
  href?: string;
  onClick?: () => void;
};

export type DestinationCardProps = {
  name: string;
  summary: string;
  /** Available to raid, the hero's current point, locked by level, or a later landmark. */
  kind?: DestinationKind;
  /** The lock or "later" reason. It fills the badge and the disabled button. */
  reason?: string;
  facts?: DestinationFact[];
  /** The confirming action. Ignored while the place is locked or later. */
  action?: DestinationAction;
  /** Rectangular place art. A PNG stub until the painted plate exists. */
  art?: string;
};

/** The badge mark of an open place and of the hero's point. Closed places carry a reason. */
const BADGE: Record<DestinationKind, string> = {
  available: "◆ Доступна для вылазки",
  current: "◈ Текущая точка",
  locked: "",
  later: "◇",
};

/**
 * The point card beside the Заречье map. Selection fills this card. The action is the
 * only control that enters the place; choosing a cell never moves the hero.
 */
export function DestinationCard({
  name,
  summary,
  kind = "available",
  reason,
  facts = [],
  action,
  art,
}: DestinationCardProps) {
  const titleId = useId();
  const closed = kind === "locked" || kind === "later";
  const badge = closed ? `${BADGE[kind]} ${reason ?? ""}`.trim() : BADGE[kind];

  return (
    <aside className="panel destination-card" aria-labelledby={titleId}>
      <p className="destination-card__kicker">Точка пути</p>
      <h2 id={titleId}>{name}</h2>
      <p className={`destination-card__badge destination-card__badge--${kind}`}>
        {/* The lock is drawn, as on the field; the empty diamond names a later place. */}
        {kind === "locked" ? <LockGlyph /> : null}
        {kind === "locked" ? reason : badge}
      </p>
      {art ? <img className="destination-card__art" src={art} alt="" width={512} height={256} /> : null}
      <KnotDivider />
      <p className="destination-card__summary">{summary}</p>
      {facts.length ? (
        <dl className="destination-facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {closed ? (
        <p className="destination-card__reason">{reason}. Выбрать другую точку можно без потери Сил.</p>
      ) : null}
      <Button
        wide
        variant={closed ? "default" : "gold"}
        disabled={closed || undefined}
        href={closed ? undefined : action?.href}
        onClick={action?.onClick}
      >
        {closed ? reason : action?.label}
      </Button>
    </aside>
  );
}
