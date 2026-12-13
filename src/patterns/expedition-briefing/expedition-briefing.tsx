import { Button } from "../../components/button/button";
import { Chip, type ChipTone } from "../../components/chip/chip";
import { KnotDivider } from "../../components/knot-divider/knot-divider";
import { Panel } from "../../components/panel/panel";
import "./expedition-briefing.css";

export type BriefingEnemy = {
  id: string;
  name: string;
  role: "обычный" | "элита" | "босс";
  hp: number;
  damage: number;
  damageType: string;
  habits: string[];
};

export type ExpeditionBriefingProps = {
  locationName: string;
  levelBand: string;
  description: string;
  art?: string;
  fights: BriefingEnemy[];
  entryCost: number;
  forces: { value: number; max: number };
  bonusLabel: string;
  potionsCount: number;
  onStart?: () => void;
  onBack?: () => void;
};

const ROLE_TONE: Record<BriefingEnemy["role"], ChipTone> = {
  обычный: "neutral",
  элита: "gold",
  босс: "blood",
};

/** Pre-expedition briefing showing all three enemies, entry cost, and bonus. */
export function ExpeditionBriefing({
  locationName,
  levelBand,
  description,
  art,
  fights,
  entryCost,
  forces,
  bonusLabel,
  potionsCount,
  onStart,
  onBack,
}: ExpeditionBriefingProps) {
  const enoughForces = forces.value >= entryCost;

  return (
    <div className="briefing">
      <Panel className="briefing__main" label="Маршрут вылазки">
        <div className="briefing__head">
          <div>
            <p className="briefing__kicker">{levelBand}</p>
            <h1>{locationName}</h1>
            <p className="briefing__desc">{description}</p>
          </div>
          {art ? <img src={art} alt={locationName} className="briefing__thumb" /> : null}
        </div>

        <KnotDivider />

        <div className="briefing__subhead">
          <h2>Три схватки по порядку</h2>
          <span className="briefing__subnote">Сложность и повадки не скрыты</span>
        </div>

        <div className="briefing__fights">
          {fights.map((enemy, idx) => (
            <article className="briefing-fight" key={enemy.id}>
              <div className="briefing-fight__top">
                <span className="briefing-fight__index">Схватка {idx + 1}</span>
                <Chip tone={ROLE_TONE[enemy.role]}>{enemy.role}</Chip>
              </div>
              <strong className="briefing-fight__name">{enemy.name}</strong>
              <span className="briefing-fight__stats num">
                {enemy.hp} ХП · урон {enemy.damage} ({enemy.damageType})
              </span>
              <div className="briefing-fight__habits">
                {enemy.habits.map((habit, habitIdx) => (
                  <Chip key={`${enemy.id}-${habitIdx}`}>{habit}</Chip>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Panel>

      <Panel className="briefing__aside" label="Условия вылазки">
        <h2>Подготовка к вылазке</h2>

        <div className="briefing__facts">
          <div className="briefing__fact">
            <div className="briefing__fact-label">Цена входа</div>
            <div className="briefing__fact-value briefing__fact-value--gold num">{entryCost} Сил</div>
          </div>
          <div className="briefing__fact">
            <div className="briefing__fact-label">Запас Сил</div>
            <div className="briefing__fact-value num">
              {forces.value} / {forces.max}
            </div>
          </div>
          <div className="briefing__fact">
            <div className="briefing__fact-label">Бонус за 3 победы</div>
            <div className="briefing__fact-value num">{bonusLabel}</div>
          </div>
          <div className="briefing__fact">
            <div className="briefing__fact-label">Склянки в дорогу</div>
            <div className="briefing__fact-value num">{potionsCount} Зелья здоровья</div>
          </div>
        </div>

        {!enoughForces ? (
          <div className="briefing__warning" role="status">
            Не хватает Сил: нужно {entryCost}, сейчас {forces.value}. Отдохни или дождись восстановления.
          </div>
        ) : null}

        <div className="briefing__actions">
          <Button wide size="lg" variant="gold" disabled={!enoughForces} onClick={onStart}>
            {enoughForces ? `Начать вылазку (${entryCost} Сил)` : "Недостаточно Сил"}
          </Button>
          <Button wide onClick={onBack}>
            Назад на карту
          </Button>
        </div>
      </Panel>
    </div>
  );
}
