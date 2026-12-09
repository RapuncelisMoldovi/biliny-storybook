import { Button } from "../../components/button/button";
import { Icon, type IconName } from "../../components/icon/icon";

export type ResultsProps = {
  outcome: "win" | "loss";
  rows: { label: string; value: string; icon?: IconName }[];
  loot?: string[];
  levelUp?: boolean;
  onContinue?: () => void;
};

/** What the expedition paid out: experience, silver, loot and the next step. */
export function ResultsSummary({ outcome, rows, loot = [], levelUp = false, onContinue }: ResultsProps) {
  return (
    <section className="results" aria-label={outcome === "win" ? "Итоги вылазки" : "Поражение"}>
      <h2>{outcome === "win" ? "Вылазка окончена" : "Ты пал"}</h2>
      {levelUp ? <p className="stat-block__free">Новый уровень! Свободных очков: 1</p> : null}
      <div className="results__rows">
        {rows.map((row) => (
          <div className="results__row" key={row.label}>
            <span className="muted results__label">
              {row.icon ? <Icon name={row.icon} size={20} /> : null}
              {row.label}
            </span>
            <span className="num">{row.value}</span>
          </div>
        ))}
      </div>
      {loot.length ? (
        <>
          <div className="cap">Добыча</div>
          <ul className="sb-col" style={{ gap: 4 }}>
            {loot.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      ) : null}
      <Button variant="primary" size="lg" onClick={onContinue}>
        {outcome === "win" ? "В Острог" : "Попробовать снова"}
      </Button>
    </section>
  );
}
