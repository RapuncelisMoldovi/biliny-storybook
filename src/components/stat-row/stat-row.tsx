import { Stepper } from "../stepper/stepper";
import "./stat-row.css";

export type StatRowProps = {
  /** «Сила», «Ловкость» — sentence case. */
  name: string;
  /** One line on what the stat does; it fills the empty middle of the row. */
  description: string;
  /** Class profile the stat belongs to: «Ратник». */
  profile?: string;
  value: number;
  /** Called with no arguments; the server decides the result. */
  onAdd?: () => void;
  /** True when points are exhausted or the stat is capped. */
  maxed?: boolean;
};

/** 44 px tall: name 88, description flexible, profile right, value 28, plus 28. */
export function StatRow({ name, description, profile, value, onAdd, maxed = false }: StatRowProps) {
  return (
    <div className="stat-row">
      <span className="stat-row__name">{name}</span>
      <span className="stat-row__desc">{description}</span>
      {profile ? (
        <span className="stat-row__profile">
          профиль · <b>{profile}</b>
        </span>
      ) : null}
      <b className="stat-row__value num">{value}</b>
      <Stepper sign="+" label={`Добавить: ${name}`} disabled={maxed} onClick={onAdd} />
    </div>
  );
}
