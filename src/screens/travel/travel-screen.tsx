import { TopBar } from "../../patterns/top-bar/top-bar";
import { HeroRail } from "../../patterns/hero-rail/hero-rail";
import { RailNav, type RailNavItem } from "../../patterns/rail-nav/rail-nav";
import {
  DestinationCard,
  type DestinationFact,
  type DestinationAction,
} from "../../patterns/destination-card/destination-card";
import { hero } from "../../fixtures";
import { ScreenState, type ScreenStateKind } from "../screen-state";
import "../screens.css";

type NodeKind = "camp" | "village" | "herb" | "boss" | "mob" | "shrine";
type NodeStatus = "available" | "locked" | "later";

type MapNode = {
  id: string;
  name: string;
  kind: NodeKind;
  /** Position as a share of the surface, so the map survives any width. */
  x: number;
  y: number;
  status: NodeStatus;
  summary: string;
  reason?: string;
};

/** Four MVP destinations plus eight landmarks that are already on the land but not playable. */
const NODES: MapNode[] = [
  {
    id: "ostrog",
    name: "Острог",
    kind: "camp",
    x: 14,
    y: 64,
    status: "available",
    summary: "Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя.",
  },
  {
    id: "ves",
    name: "Заброшенная весь",
    kind: "village",
    x: 25,
    y: 28,
    status: "available",
    summary: "Локация 1–3-го уровня. Три боя; начало вылазки стоит 5 Сил.",
  },
  {
    id: "bor",
    name: "Тихий бор",
    kind: "herb",
    x: 44,
    y: 22,
    status: "available",
    summary: "Локация 3–6-го уровня. Три боя; начало вылазки стоит 5 Сил.",
  },
  {
    id: "kurgan",
    name: "Курган",
    kind: "boss",
    x: 82,
    y: 16,
    status: "locked",
    summary: "Локация 6–10-го уровня.",
    reason: "Нужен 6-й уровень",
  },
  {
    id: "pole",
    name: "Поле",
    kind: "mob",
    x: 38,
    y: 57,
    status: "later",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    reason: "Экран позже",
  },
  {
    id: "logovo",
    name: "Логово",
    kind: "boss",
    x: 57,
    y: 38,
    status: "later",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    reason: "Экран позже",
  },
  {
    id: "travy",
    name: "Травы",
    kind: "herb",
    x: 10,
    y: 38,
    status: "later",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    reason: "Экран позже",
  },
  {
    id: "melnica",
    name: "Мельница",
    kind: "village",
    x: 57,
    y: 76,
    status: "later",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    reason: "Экран позже",
  },
  {
    id: "brod",
    name: "Брод",
    kind: "mob",
    x: 70,
    y: 47,
    status: "later",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    reason: "Экран позже",
  },
  {
    id: "chasovnya",
    name: "Часовня",
    kind: "shrine",
    x: 82,
    y: 78,
    status: "later",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    reason: "Экран позже",
  },
  {
    id: "kladbishe",
    name: "Кладбище",
    kind: "mob",
    x: 89,
    y: 57,
    status: "later",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    reason: "Экран позже",
  },
  {
    id: "tropa",
    name: "Волчья тропа",
    kind: "mob",
    x: 73,
    y: 31,
    status: "later",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    reason: "Экран позже",
  },
];

const NAV: RailNavItem[] = [
  { key: "map", label: "Карта", href: "#map", current: true },
  { key: "hero", label: "Герой", href: "#hero" },
  { key: "journal", label: "Журнал", note: "экран позже" },
  { key: "merchant", label: "Торговец", href: "#merchant" },
  { key: "shrine", label: "Капище", href: "#shrine" },
];

const HINT = "Выбор не перемещает героя. Подтверди действие, когда будешь готов.";

function destinationOf(node: MapNode, currentId: string) {
  const isCurrent = node.id === currentId;
  const facts: DestinationFact[] =
    node.status !== "available"
      ? []
      : node.id === "ostrog"
        ? [
            { label: "Переход", value: "0 Сил" },
            { label: "Лечение", value: "Бесплатно" },
          ]
        : [
            { label: "Переход", value: "0 Сил" },
            { label: "Вылазка", value: "3 боя · 5 Сил" },
          ];

  const status = isCurrent
    ? { text: "◎ Текущая точка" }
    : node.status === "available"
      ? undefined
      : { text: `${node.reason}. Выбрать другую точку можно без потери Сил.`, tone: "muted" as const };

  const action: DestinationAction =
    node.status !== "available"
      ? { label: node.reason ?? "Закрыто", disabled: true }
      : node.id === "ostrog"
        ? { label: "Войти в Острог", href: "#ostrog" }
        : { label: "К вылазке", href: `#briefing-${node.id}` };

  return { facts, status, action };
}

/** The map is a composition, not a component: nodes are buttons, roads are decoration. */
function MapCanvas({ selected, current }: { selected: string; current: string }) {
  return (
    <div className="map">
      <div className="map__head">
        <div>
          <div className="cap">Свободная карта</div>
          <h1>Заречье</h1>
        </div>
        <span className="map__lead">Переход по карте · 0 Сил</span>
      </div>

      <div className="map__surface" role="region" aria-label="Свободная карта Заречья">
        <svg aria-hidden="true" viewBox="0 0 1120 756" preserveAspectRatio="none">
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

        {NODES.map((node) => {
          const isCurrent = node.id === current;
          const isOpen = node.status === "available";
          return (
            <button
              key={node.id}
              type="button"
              className={isCurrent ? "map-node map-node--current" : "map-node"}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              aria-pressed={node.id === selected}
              aria-disabled={isOpen ? undefined : true}
              aria-label={
                isOpen ? `${node.name}${isCurrent ? ", текущая точка" : ""}` : `${node.name}: ${node.reason}`
              }
            >
              <span className={`map-node__pin map-node__pin--${node.kind}`} aria-hidden="true" />
              <span className="map-node__label">{node.name}</span>
              {isCurrent ? <span className="map-node__sub">ты здесь</span> : null}
              {isOpen ? null : <span className="map-node__sub">{node.reason}</span>}
            </button>
          );
        })}

        <div className="map-legend" aria-label="Условные обозначения">
          <span>◎ текущая точка</span>
          <span>◆ вылазка</span>
          <span>○ будущая точка</span>
        </div>
      </div>
    </div>
  );
}

export type TravelScreenProps = {
  state?: ScreenStateKind;
  /** The destination the player is inspecting. */
  selected?: string;
  /** Where the character actually stands; it only moves on confirmation. */
  current?: string;
};

/** «Путешествие»: the root screen. Rail with the section list, the free map, the destination card. */
export function TravelScreen({ state = "full", selected = "ves", current = "ostrog" }: TravelScreenProps) {
  const node = NODES.find((entry) => entry.id === selected) ?? NODES[0]!;
  const { facts, status, action } = destinationOf(node, current);

  return (
    <div className="app">
      <TopBar
        region="ЗАРЕЧЬЕ"
        place="свободная карта"
        forces={hero.forces}
        gold={hero.gold}
        silver={hero.silver}
        level={hero.level}
      />

      <main className="travel-main">
        <HeroRail
          name={hero.name}
          cls={hero.cls}
          level={hero.level}
          hp={hero.hp}
          sp={hero.sp}
          footnotes={[
            `Урон ${hero.damage} · Броня ${hero.armor}`,
            `Крит ${hero.crit} · Магрезист 5%`,
            "Переходы по карте · 0 Сил",
          ]}
        >
          <RailNav items={NAV} />
        </HeroRail>

        {state === "full" ? (
          <>
            <MapCanvas selected={selected} current={current} />
            <DestinationCard
              name={node.name}
              summary={node.summary}
              status={status}
              facts={facts}
              action={action}
              hint={HINT}
            />
          </>
        ) : (
          <ScreenState kind={state} title="Карта Заречья" />
        )}
      </main>
    </div>
  );
}
