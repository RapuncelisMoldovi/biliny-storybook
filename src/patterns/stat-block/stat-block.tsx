import type { StatIcon } from "../../assets/stats";
import { StatRow } from "../../components/stat-row/stat-row";
import { Button } from "../../components/button/button";

export type StatEntry = {
  name: string;
  description: string;
  profile?: string;
  profilePrefix?: boolean;
  value: number;
  icon?: StatIcon;
  allocated?: string;
};
export type DerivedEntry = { name: string; value: string };

export type StatBlockProps = {
  stats: StatEntry[];
  derived: DerivedEntry[];
  freePoints?: number;
  onAdd?: () => void;
  onRespec?: () => void;
};

/** Five stats, their derived values and the respec control that sits at the bottom edge. */
export function StatBlock({ stats, derived, freePoints = 0, onAdd, onRespec }: StatBlockProps) {
  return (
    <div className="stat-block">
      <div className="stat-block__head">
        <h3>ХАРАКТЕРИСТИКИ</h3>
        {freePoints > 0 ? <p className="stat-block__free">Свободных очков: {freePoints}</p> : null}
      </div>
      {stats.map((stat) => (
        <StatRow
          key={stat.name}
          {...stat}
          maxed={freePoints === 0}
          onAdd={onAdd}
        />
      ))}

      <h3 style={{ marginTop: 8 }}>ПРОИЗВОДНЫЕ</h3>
      {derived.map((row) => (
        <div className="derived-row" key={row.name}>
          <span>{row.name}</span>
          <span className="num">{row.value}</span>
        </div>
      ))}

      <Button className="respec" wide icon="↺" onClick={onRespec} style={{ marginTop: 16 }}>
        Сброс характеристик — 1 златник
      </Button>
    </div>
  );
}
