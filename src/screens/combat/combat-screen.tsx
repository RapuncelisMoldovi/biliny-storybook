import { ArtSlot } from "../../components/art-slot/art-slot";
import { TopBar } from "../../patterns/top-bar/top-bar";
import { HeroRail } from "../../patterns/hero-rail/hero-rail";
import { EnemyCard } from "../../patterns/enemy-card/enemy-card";
import { CombatLog } from "../../patterns/combat-log/combat-log";
import { ActionBar } from "../../patterns/action-bar/action-bar";
import { combatSkills, enemy, hero, heroCombat, logLines, prayers, statuses } from "../../fixtures";
import { ScreenState, type ScreenStateKind } from "../screen-state";
import "../screens.css";

export type CombatScreenProps = {
  state?: ScreenStateKind;
  enemyHp?: number;
  playerHp?: number;
};

/** «Бой»: art band, rail, enemy card, log, eleven actions. */
export function CombatScreen({ state = "full", enemyHp = enemy.hp.value, playerHp = heroCombat.hp.value }: CombatScreenProps) {
  return (
    <div className="app">
      <TopBar
        region="ЗАРЕЧЬЕ"
        place="Заброшенная весь"
        forces={hero.forces}
        gold={hero.gold} silver={hero.silver}
        level={hero.level}
        back={{ href: "#map", label: "Покинуть бой и вернуться на карту", retreat: true }}
      />

      <ArtSlot
        id="loc_ves"
        width={1440}
        height={300}
        className="art-slot--band"
        label="Заброшенная весь: дым над крышами"
      >
        <span className="artband__mark">loc_ves · 1920×1080 · фокус в центральных 1440</span>
        <span className="artband__silhouette" style={{ left: 40, width: 150, height: 110, borderRadius: "50% 50% 0 0" }} />
        <span className="artband__silhouette" style={{ left: 248, width: 220, height: 150, borderRadius: "50% 50% 0 0" }} />
        <span className="artband__silhouette" style={{ left: 520, width: 180, height: 95, borderRadius: "50% 50% 0 0" }} />
        <span className="artband__silhouette" style={{ left: 760, width: 260, height: 160, borderRadius: "50% 50% 0 0" }} />
        <span className="artband__silhouette" style={{ left: 1060, width: 200, height: 120, borderRadius: "50% 50% 0 0" }} />
        <h1>ЗАБРОШЕННАЯ ВЕСЬ</h1>
        <span className="artband__sub">ур. 1–3 · дым над крышами, да вороньё</span>
      </ArtSlot>

      {state === "full" ? (
        <>
          <main className="combat-main">
            <div className="combat-center">
              <HeroRail
                name={hero.name}
                cls={hero.cls}
                level={hero.level}
                hp={{ value: playerHp, max: heroCombat.hp.max }}
                sp={heroCombat.sp}
                statuses={statuses}
                prayers={prayers}
                footnotes={["Покровители: Перун · Мокошь", "Ранги: Выпад 2 · Стойка 1 · Клич 1"]}
              />
              <EnemyCard
                name={enemy.name}
                level={enemy.level}
                kind={enemy.kind}
                hp={{ value: enemyHp, max: enemy.hp.max }}
                round={enemy.round}
                rounds={enemy.rounds}
                habits={[...enemy.habits]}
                current={enemy.current}
                notes={["Вцепиться наносит кровотечение.", "Следующий раунд — третий в цикле: после него упырь отходит."]}
              />
            </div>
            <CombatLog lines={logLines} advice="После Вцепиться враг отдыхает раунд — бей уязвимым умением." />
          </main>
          <ActionBar skills={combatSkills} />
        </>
      ) : (
        <ScreenState kind={state} title="Бой" />
      )}
    </div>
  );
}
