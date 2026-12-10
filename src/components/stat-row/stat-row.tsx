import { STAT_MARK, type StatIcon } from "../../assets/stats";
import { Stepper } from "../stepper/stepper";
import "./stat-row.css";

export type StatRowProps = {
  /** «Сила», «Ловкость» — sentence case. */
  name: string;
  /** One line on what the stat does; it fills the empty middle of the row. */
  description: string;
  /** Class profile the stat belongs to: «Ратник». */
  profile?: string;
  /** Most rows read «профиль · Ратник»; the shared stats drop the prefix. */
  profilePrefix?: boolean;
  value: number;
  /** Prototype mark: ⚔️ 🏹 🔮 🛡️ ❤️. */
  icon?: StatIcon;
  /** Points already spent here, e.g. «+2». */
  allocated?: string;
  /** Called with no arguments; the server decides the result. */
  onAdd?: () => void;
  /** True when points are exhausted or the stat is capped. */
  maxed?: boolean;
};

/** 44 px tall: icon 24, name 88, description flexible, profile right, value 28, plus 28. */
export function StatRow({
  name,
  description,
  profile,
  profilePrefix = true,
  value,
  icon,
  allocated,
  onAdd,
  maxed = false,
}: StatRowProps) {
  return (
    <div className="stat-row">
      {icon ? (
        <span className="stat-row__icon" aria-hidden="true">
          {STAT_MARK[icon]}
        </span>
      ) : null}
      <span className="stat-row__name">{name}</span>
      {allocated ? <span className="stat-row__alloc">{allocated}</span> : null}
      <span className="stat-row__desc">{description}</span>
      {profile ? (
        <span className="stat-row__profile">
          {profilePrefix ? (
            <>
              профиль · <b>{profile}</b>
            </>
          ) : (
            profile
          )}
        </span>
      ) : null}
      <b className="stat-row__value num">{value}</b>
      <Stepper sign="+" label={`Добавить: ${name}`} disabled={maxed} onClick={onAdd} />
    </div>
  );
}
