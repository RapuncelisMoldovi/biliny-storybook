import { TopBar } from "../../patterns/top-bar/top-bar";
import { HeroRail } from "../../patterns/hero-rail/hero-rail";
import { ActionBar } from "../../patterns/action-bar/action-bar";
import { hero } from "../../fixtures";
import { ScreenState, type ScreenStateKind } from "../screen-state";
import "../screens.css";

type NodeKind = "camp" | "village" | "mob" | "boss" | "shrine" | "herb" | "locked";

const NODES: { id: string; name: string; kind: NodeKind; x: number; y: number; locked?: boolean }[] = [
  { id: "ostrog", name: "Острог", kind: "camp", x: 152, y: 472 },
  { id: "ves", name: "Заброшенная весь", kind: "village", x: 272, y: 208 },
  { id: "pole", name: "Поле", kind: "mob", x: 420, y: 432 },
  { id: "logovo", name: "Логово", kind: "mob", x: 520, y: 152 },
  { id: "kapishe", name: "Капище", kind: "shrine", x: 300, y: 640 },
  { id: "travy", name: "Травы", kind: "herb", x: 92, y: 332 },
  { id: "melnica", name: "Мельница", kind: "mob", x: 640, y: 560 },
  { id: "brod", name: "Брод", kind: "mob", x: 760, y: 332 },
  { id: "chasovnya", name: "Часовня", kind: "shrine", x: 860, y: 620 },
  { id: "kladbishe", name: "Кладбище", kind: "mob", x: 980, y: 432 },
  { id: "tropa", name: "Волчья тропа", kind: "mob", x: 900, y: 200 },
  { id: "kurgan", name: "Курган", kind: "locked", x: 1032, y: 120, locked: true },
];

/** The map is a composition, not a component: nodes are buttons, the roads are decoration. */
function MapCanvas({ selected }: { selected: string }) {
  return (
    <div className="map" role="region" aria-label="Карта Заречья">
      <h1 className="sr-only">Карта Заречья: выбери точку пути</h1>
      <svg aria-hidden="true" viewBox="0 0 1120 756" preserveAspectRatio="none">
        <ellipse cx="240" cy="160" rx="260" ry="120" fill="var(--map-forest)" opacity="0.85" />
        <ellipse cx="760" cy="620" rx="300" ry="132" fill="var(--map-forest)" opacity="0.7" />
        <path
          d="M0,520 C160,500 260,472 420,488 C560,500 660,472 800,488 C920,500 1020,472 1120,488"
          fill="none"
          stroke="var(--map-road-dark)"
          strokeWidth="26"
        />
        <path
          d="M0,520 C160,500 260,472 420,488 C560,500 660,472 800,488 C920,500 1020,472 1120,488"
          fill="none"
          stroke="var(--map-road)"
          strokeWidth="8"
        />
        <path d="M272,208 C320,300 380,380 420,432" fill="none" stroke="var(--line)" strokeWidth="4" strokeDasharray="12 8" />
        <path d="M420,432 C520,380 600,340 760,332" fill="none" stroke="var(--line)" strokeWidth="4" strokeDasharray="12 8" />
        <path d="M640,560 C700,500 820,480 980,432" fill="none" stroke="var(--line)" strokeWidth="4" strokeDasharray="12 8" />
      </svg>

      {NODES.map((node) => (
        <button
          key={node.id}
          type="button"
          className="map-node"
          style={{ left: node.x, top: node.y }}
          aria-pressed={node.id === selected}
          aria-disabled={node.locked || undefined}
          aria-label={node.locked ? `${node.name}, закрыто до 6 уровня` : node.name}
        >
          <span className={`map-node__pin map-node__pin--${node.kind}`} aria-hidden="true" />
          <span className="map-node__label">{node.name}</span>
        </button>
      ))}

      <div className="map-legend" aria-label="Условные обозначения">
        <span><i className="map-node__pin map-node__pin--camp" aria-hidden="true" /> Острог</span>
        <span><i className="map-node__pin map-node__pin--mob" aria-hidden="true" /> Бой</span>
        <span><i className="map-node__pin map-node__pin--shrine" aria-hidden="true" /> Капище</span>
        <span><i className="map-node__pin map-node__pin--locked" aria-hidden="true" /> Закрыто</span>
      </div>
    </div>
  );
}

export type TravelScreenProps = {
  state?: ScreenStateKind;
  selected?: string;
};

/** «Путешествие»: the root screen. Rail, map, one action. */
export function TravelScreen({ state = "full", selected = "ostrog" }: TravelScreenProps) {
  return (
    <div className="app">
      <TopBar region="ЗАРЕЧЬЕ" place="у Острога" forces={hero.forces} gold={hero.gold} silver={hero.silver} level={hero.level} />
      <main className="travel-main">
        <HeroRail
          name={hero.name}
          cls={hero.cls}
          level={hero.level}
          hp={hero.hp}
          sp={hero.sp}
          footnotes={[`Урон ${hero.damage} · Броня ${hero.armor}`, `Крит ${hero.crit} · Уклонение ${hero.dodge}`]}
        />
        {state === "full" ? <MapCanvas selected={selected} /> : <ScreenState kind={state} title="Карта Заречья" />}
      </main>
      <ActionBar
        hint={<>До веси — <b>2 перехода</b>. Сил хватит на 7.</>}
        action={{ label: "Идти · 1 сила" }}
      />
    </div>
  );
}
