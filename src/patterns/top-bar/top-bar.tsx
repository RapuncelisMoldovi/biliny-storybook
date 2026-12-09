import { Bar } from "../../components/bar/bar";
import { BackLink } from "../../components/back-link/back-link";
import { ResourcePill } from "../../components/resource-pill/resource-pill";

export type TopBarProps = {
  region: string;
  place: string;
  forces: { value: number; max: number };
  silver: string;
  level: number;
  back?: { href: string; label: string; retreat?: boolean };
};

/** The 56 px header: region, place, then forces, silver and level, right-aligned. */
export function TopBar({ region, place, forces, silver, level, back }: TopBarProps) {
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
      <ResourcePill label="Сребро" value={silver} />
      <span className="resource-pill">
        <b className="num">ур. {level}</b>
      </span>
    </header>
  );
}
