import { ArtSlot } from "../../components/art-slot/art-slot";
import { Bar } from "../../components/bar/bar";

export type EnemyCardProps = {
  name: string;
  level: number;
  kind: string;
  hp: { value: number; max: number };
  round: number;
  rounds: number;
  habits: string[];
  current: number;
  notes?: string[];
};

/** Enemy identity, health, the round counter and the habit cycle. */
export function EnemyCard({ name, level, kind, hp, round, rounds, habits, current, notes = [] }: EnemyCardProps) {
  return (
    <section className="enemy" aria-label={`Противник: ${name}`}>
      <ArtSlot id="enemy_upyr" width={360} height={300} className="art-slot--enemy" label={`Портрет: ${name}`} />
      <div className="enemy__info">
        <h2 className="enemy__name">{name.toUpperCase()}</h2>
        <div className="muted" style={{ fontSize: 12 }}>
          ур. {level} · {kind}
        </div>
        <div className="cap" style={{ marginTop: 8 }}>
          Здоровье
        </div>
        <div className="enemy__hp">
          <Bar kind="hp" size="lg" value={hp.value} max={hp.max} label={`Здоровье врага ${hp.value} из ${hp.max}`} />
          <b className="num" style={{ fontSize: 13 }}>
            {hp.value}/{hp.max}
          </b>
        </div>
        <div className="round" style={{ marginTop: 12 }}>
          РАУНД {round} ИЗ {rounds} · твой ход
        </div>
        <div className="cap" style={{ marginTop: 12 }}>
          Повадка
        </div>
        <div className="habits">
          {habits.map((habit, index) => (
            <b className="habit" key={`${habit}-${index}`} data-now={index === current ? "" : undefined}>
              {habit}
            </b>
          ))}
        </div>
        {notes.length ? (
          <div className="muted" style={{ fontSize: 12, lineHeight: 1.8, marginTop: 12 }}>
            {notes.map((note) => (
              <div key={note}>{note}</div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
