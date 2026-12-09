import type { ReactNode } from "react";
import { RARITIES, type Rarity } from "../rarity/rarity";
import "./item-card.css";

export type ItemCardProps = {
  title: string;
  rarity: Rarity;
  /** Slot and level line: «Оружие · ур. 1». */
  meta?: string;
  children?: ReactNode;
  /** Action buttons; the card itself never acts. */
  actions?: ReactNode;
};

/** The item tooltip: 216 px wide, 2 px rarity border, anchored and clamped by its host. */
export function ItemCard({ title, rarity, meta, children, actions }: ItemCardProps) {
  return (
    <div className={`item-card item-card--${rarity}`} role="dialog" aria-label={title}>
      <h4 className="item-card__title">{title}</h4>
      <p className="item-card__meta">
        <span className="item-card__rarity">{RARITIES[rarity].name}</span>
        {meta ? <span className="dim"> · {meta}</span> : null}
      </p>
      <div className="item-card__body">{children}</div>
      {actions ? <div className="item-card__actions">{actions}</div> : null}
    </div>
  );
}
