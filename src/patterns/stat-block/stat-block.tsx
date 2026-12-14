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

export type RespecState = {
  costGold: number;
  spentPoints: number;
  canRespec: boolean;
  reason?: string | null;
  confirming?: boolean;
};

export type StatBlockProps = {
  stats: StatEntry[];
  derived: DerivedEntry[];
  freePoints?: number;
  /** Server projection of the respec controls; omitted, the block keeps its plain button. */
  respec?: RespecState;
  onAdd?: () => void;
  onRespec?: () => void;
  onRespecCancel?: () => void;
};

/** Five stats, their derived values and the respec control that sits at the bottom edge. */
export function StatBlock({ stats, derived, freePoints = 0, respec, onAdd, onRespec, onRespecCancel }: StatBlockProps) {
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

      {respec ? (
        <div className="stat-block__respec">
          <p className="stat-block__respec-note">
            Сброс вернёт все вложенные очки и характеристики к базовым. Стоимость — {respec.costGold} зл.
          </p>
          {respec.canRespec ? (
            respec.confirming ? (
              <div className="stat-block__confirm" role="group" aria-label="Подтверждение сброса">
                <p>
                  Вернуть вложенные очки: {respec.spentPoints}. Цена сброса: {respec.costGold} зл.
                </p>
                <div className="stat-block__confirm-actions">
                  <Button size="sm" variant="gold" onClick={onRespec}>
                    Подтвердить сброс
                  </Button>
                  <Button size="sm" onClick={onRespecCancel}>
                    Отмена
                  </Button>
                </div>
              </div>
            ) : (
              <Button className="respec" wide icon="↺" onClick={onRespec}>
                Сбросить характеристики — {respec.costGold} зл.
              </Button>
            )
          ) : (
            <p className="stat-block__respec-reason">{respec.reason ?? "Сброс сейчас недоступен."}</p>
          )}
        </div>
      ) : (
        <Button className="respec" wide icon="↺" onClick={onRespec} style={{ marginTop: 16 }}>
          Сброс характеристик — 1 златник
        </Button>
      )}
    </div>
  );
}
