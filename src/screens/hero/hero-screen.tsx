import { TopBar } from "../../patterns/top-bar/top-bar";
import { PaperDoll } from "../../patterns/paper-doll/paper-doll";
import { BagGrid } from "../../patterns/bag-grid/bag-grid";
import { StatBlock } from "../../patterns/stat-block/stat-block";
import { ItemCard } from "../../components/item-card/item-card";
import { Button } from "../../components/button/button";
import { bagItems, derived, hero, stats } from "../../fixtures";
import { ScreenState, type ScreenStateKind } from "../screen-state";
import "../screens.css";

const LEFT = [
  { slotName: "Шлем", itemName: "Шапка", rarity: "common" as const, glyph: "▲" },
  { slotName: "Доспех", itemName: "Кольчуга", rarity: "solid" as const, glyph: "▣" },
  { slotName: "Перчатки", itemName: "Рукавицы", rarity: "common" as const, glyph: "✋" },
  { slotName: "Поножи", itemName: "Ноговицы", rarity: "common" as const, glyph: "Ⅱ" },
  { slotName: "Сапоги", itemName: "Сапоги", rarity: "rare" as const, glyph: "▽" },
];

const RIGHT = [
  { slotName: "Оружие", itemName: "Меч железный", rarity: "common" as const, glyph: "⚔" },
  { slotName: "Щит", empty: true },
  { slotName: "Амулет", itemName: "Оберег", rarity: "epic" as const, glyph: "◈" },
  { slotName: "Плащ", itemName: "Плащ", rarity: "common" as const, glyph: "◤" },
  { slotName: "Кольцо", empty: true },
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
            <StatBlock stats={stats} derived={derived} />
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
