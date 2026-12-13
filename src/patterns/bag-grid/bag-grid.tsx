import type { GearArt } from "../../assets/gear";
import { BagCell } from "../../components/bag-cell/bag-cell";
import { FilterChip } from "../../components/filter-chip/filter-chip";
import type { Rarity } from "../../components/rarity/rarity";

export type BagItem = {
  name: string;
  glyph?: string;
  art?: GearArt;
  rarity: Rarity;
  category: "weapon" | "armor" | "jewel" | "use";
};

export type BagGridProps = {
  items: BagItem[];
  /** `all` or one category id. The screen owns the state; the grid renders it. */
  filter?: string;
  /** The item the hero sheet highlights after a slot click. */
  recommendedName?: string;
  onFilter?: (id: string) => void;
};

const FILTERS = [
  { id: "all", label: "Все" },
  { id: "weapon", label: "Оружие" },
  { id: "armor", label: "Доспех" },
  { id: "jewel", label: "Украшения" },
  { id: "use", label: "Расходники" },
];

const CELLS = 50;

/** 50 cells, the base bag size: ten per row, 44 px with an 8 px gutter, and the category filters above. */
export function BagGrid({ items, filter = "all", recommendedName, onFilter }: BagGridProps) {
  const visible = filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <section aria-labelledby="bag-title">
      <div className="bag-head">
        <h3 id="bag-title">МЕШОК · {items.length} / {CELLS}</h3>
        <div className="filters" role="group" aria-label="Фильтр мешка">
          {FILTERS.map((entry) => (
            <FilterChip
              key={entry.id}
              pressed={filter === entry.id}
              count={entry.id === "all" ? items.length : items.filter((item) => item.category === entry.id).length}
              onClick={() => onFilter?.(entry.id)}
            >
              {entry.label}
            </FilterChip>
          ))}
        </div>
      </div>
      <div className="bag-grid">
        {Array.from({ length: CELLS }, (_, index) => {
          const item = visible[index];
          return item ? (
            <BagCell
              key={index}
              label={item.name}
              filled
              rarity={item.rarity}
              art={item.art}
              glyph={item.glyph}
              recommended={item.name === recommendedName}
            />
          ) : (
            <BagCell key={index} label={`Пустая ячейка ${index + 1}`} />
          );
        })}
      </div>
    </section>
  );
}
