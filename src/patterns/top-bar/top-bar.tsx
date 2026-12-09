import { Bar } from "../../components/bar/bar";
import { BackLink } from "../../components/back-link/back-link";
import { Icon, type IconName } from "../../components/icon/icon";
import { ResourcePill } from "../../components/resource-pill/resource-pill";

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

function CoinPill({ icon, label, value }: { icon: IconName; label: string; value: number }) {
  return (
    <span className="resource-pill" aria-label={`${label}: ${value}`} title={label}>
      <Icon name={icon} size={20} />
      <b className="num">{value}</b>
    </span>
  );
}

/** The 56 px header: region, place, then forces, the purse and the level, right-aligned. */
export function TopBar({ region, place, forces, gold, silver, level, back }: TopBarProps) {
  return (
    <header className="top">
      {back ? <BackLink href={back.href} label={back.label} retreat={back.retreat} /> : null}
      <div className="top__region">{region}</div>
      <div className="top__place">· {place}</div>
      <div className="top__spacer" />
      <ResourcePill label="Силы" value={`${forces.value}/${forces.max}`}>
        <span style={{ width: 110 }}>
          <Bar kind="forces" value={forces.value} max={forces.max} label={`Силы ${forces.value} из ${forces.max}`} />
        </span>
      </ResourcePill>
      <CoinPill icon="gold" label="Золото" value={gold} />
      <CoinPill icon="silver" label="Сребро" value={silver} />
      <span className="resource-pill">
        <b className="num">ур. {level}</b>
      </span>
    </header>
  );
}
