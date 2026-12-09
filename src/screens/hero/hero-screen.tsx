import type { DollSlot } from "../../patterns/paper-doll/paper-doll";
import { TopBar } from "../../patterns/top-bar/top-bar";
import { PaperDoll } from "../../patterns/paper-doll/paper-doll";
import { BagGrid } from "../../patterns/bag-grid/bag-grid";
import { StatBlock } from "../../patterns/stat-block/stat-block";
import { ItemCard } from "../../components/item-card/item-card";
import { Button } from "../../components/button/button";
import { bagItems, derived, hero, stats } from "../../fixtures";
import { ScreenState, type ScreenStateKind } from "../screen-state";
import "../screens.css";

const LEFT: DollSlot[] = [
  { slotName: "Оружие", empty: true, art: "weapon" },
  { slotName: "Перчатки", empty: true, art: "gloves" },
  { slotName: "Кольцо", empty: true, art: "ring" },
  { slotName: "Пояс", empty: true, art: "belt" },
  { slotName: "Сапоги", empty: true, art: "boots" },
];

const RIGHT: DollSlot[] = [
  { slotName: "Шлем", empty: true, art: "helm" },
  { slotName: "Нагрудник", empty: true, art: "chest" },
  { slotName: "Амулет", empty: true, art: "amulet" },
  { slotName: "Поножи", empty: true, art: "legs" },
  { slotName: "Оберег", empty: true, art: "charm" },
];

export type HeroScreenProps = {
  state?: ScreenStateKind;
  tooltip?: boolean;
  filter?: string;
};

/** «Герой»: paper doll and bag on the left, stats and the item card on the right. */
export function HeroScreen({ state = "full", tooltip = false, filter = "all" }: HeroScreenProps) {
  return (
    <div className="app">
      <TopBar
        region="ОСТРОГ"
        place="лист героя"
        forces={hero.forces}
        gold={hero.gold} silver={hero.silver}
        level={hero.level}
        back={{ href: "#travel", label: "Вернуться на карту" }}
      />
      {state === "full" ? (
        <main className="hero-main">
          <section className="hero-left" aria-labelledby="hero-name">
            <h1 id="hero-name">{hero.name}</h1>
            <p className="hero-left__sub">
              {hero.cls} · ур. {hero.level}
            </p>
            <div className="hero-left__doll">
              <PaperDoll name={hero.name} cls={hero.cls} level={hero.level} left={LEFT} right={RIGHT} />
            </div>
            <div className="hero-left__bag">
              <BagGrid items={bagItems} filter={filter} />
            </div>
          </section>

          <aside className="hero-right" aria-label="Характеристики и предмет">
            <StatBlock stats={stats} derived={derived} freePoints={4} />
            {tooltip ? (
              <ItemCard
                title="Меч железный"
                rarity="common"
                meta="Оружие · ур. 1"
                actions={
                  <>
                    <Button size="sm" wide variant="primary">
                      Надеть
                    </Button>
                    <Button size="sm" wide variant="ghost">
                      Продать · 40 ср
                    </Button>
                  </>
                }
              >
                +10% к урону. Тяжёлый, но надёжный.
              </ItemCard>
            ) : null}
          </aside>
        </main>
      ) : (
        <ScreenState kind={state} title="Лист героя" />
      )}
    </div>
  );
}
