import { Button } from "../../components/button/button";
import { Icon, type IconName } from "../../components/icon/icon";

export type LevelUpDetails = {
  level: number;
  points: number;
  unlockedSkills?: string[];
  rankedSkills?: { name: string; rank: number }[];
};

export type ResultsOutcome = "win" | "loss" | "fled" | "cap";

export type ResultsLootCard = {
  id: string;
  name: string;
  meta: string;
  equipped?: boolean;
};

export type ResultsProps = {
  outcome: ResultsOutcome;
  subtitle?: string;
  rows: { label: string; value: string; icon?: IconName }[];
  loot?: string[];
  lootCards?: ResultsLootCard[];
  levelUp?: LevelUpDetails;
  onEquipLoot?: (id: string) => void;
  onContinue?: () => void;
};

const TITLES: Record<ResultsOutcome, { heading: string; button: string; aria: string }> = {
  win: { heading: "Вылазка окончена", button: "Вернуться на карту", aria: "Итоги вылазки" },
  loss: { heading: "Ты пал", button: "Вернуться на карту", aria: "Поражение" },
  fled: { heading: "Отход с тропы", button: "Вернуться на карту", aria: "Отход" },
  cap: { heading: "Бой оборван на 25-м раунде", button: "Вернуться на карту", aria: "Лимит раундов" },
};

/** What the expedition paid out: experience, silver, loot and the next step. */
export function ResultsSummary({
  outcome,
  subtitle,
  rows,
  loot = [],
  lootCards = [],
  levelUp,
  onEquipLoot,
  onContinue,
}: ResultsProps) {
  const copy = TITLES[outcome];

  return (
    <section className="results" aria-label={copy.aria}>
      <div>
        <h2>{copy.heading}</h2>
        {subtitle ? <p className="muted results__subtitle">{subtitle}</p> : null}
      </div>
      {levelUp ? (
        <div className="results__levelup" role="status">
          <p className="results__levelup-title">Новый уровень: {levelUp.level}!</p>
          <p>Получено очков характеристик: {levelUp.points}.</p>
          {levelUp.unlockedSkills?.length ? (
            <p>Открыты умения: {levelUp.unlockedSkills.join(", ")}.</p>
          ) : null}
          {levelUp.rankedSkills?.length ? (
            <p>
              Ранги повышены:{" "}
              {levelUp.rankedSkills.map((skill) => `${skill.name} — ранг ${skill.rank}`).join(", ")}.
            </p>
          ) : null}
          <p className="muted">Загляни в лист героя, чтобы вложить очки и посмотреть умения.</p>
        </div>
      ) : null}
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
      {lootCards.length ? (
        <>
          <div className="cap">Добыча (уже в мешке)</div>
          <div className="results__loot-grid">
            {lootCards.map((item) => (
              <div className="results__loot-card" key={item.id}>
                <div>
                  <div className="results__loot-name">{item.name}</div>
                  <div className="dim results__loot-meta">{item.meta}</div>
                </div>
                <Button
                  size="sm"
                  variant={item.equipped ? "default" : "gold"}
                  disabled={item.equipped}
                  onClick={() => onEquipLoot?.(item.id)}
                >
                  {item.equipped ? "Надето" : "Надеть"}
                </Button>
              </div>
            ))}
          </div>
        </>
      ) : loot.length ? (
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
        {copy.button}
      </Button>
    </section>
  );
}
