import { BackLink } from "../../components/back-link/back-link";
import { Icon } from "../../components/icon/icon";

export type TopBarProps = {
  region: string;
  place: string;
  forces: { value: number; max: number };
  /** Gold pieces, shown with the coin icon. */
  gold: number;
  /** Silver pieces, shown with the coin icon. */
  silver: number;
  level: number;
  back?: { href: string; label: string; retreat?: boolean };
};

/** The 56 px header: region, place, then forces, the purse and the level, right-aligned. */
export function TopBar({ region, place, forces, gold, silver, level, back }: TopBarProps) {
  return (
    <header className="top">
      {back ? <BackLink href={back.href} label={back.label} retreat={back.retreat} /> : null}
      <div className="top__region">{region}</div>
      <div className="top__place">· {place}</div>
      <div className="top__spacer" />
      <div className="top__stats">
        <span className="top__stat" title="Запас сил для вылазок">
          <span className="sr-only">Силы</span>
          <span className="top__pair">
            <span aria-hidden="true">⚡</span>
            <b className="num">{forces.value}/{forces.max}</b>
          </span>
        </span>
        <span className="hud-diamond" aria-hidden="true" />
        <span className="top__stat" title="Кошель">
          <span className="sr-only">Кошель</span>
          <span className="top__coin">
            <Icon name="gold" size={16} />
            <b className="num">{gold}</b>
          </span>
          <span className="top__coin">
            <Icon name="silver" size={16} />
            <b className="num">{silver}</b>
          </span>
        </span>
        <span className="hud-diamond" aria-hidden="true" />
        <span className="top__stat" title="Уровень">ур. {level}</span>
      </div>
    </header>
  );
}
