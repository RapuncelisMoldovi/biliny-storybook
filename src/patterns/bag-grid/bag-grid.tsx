import { BagCell } from "../../components/bag-cell/bag-cell";
import { FilterChip } from "../../components/filter-chip/filter-chip";
import type { Rarity } from "../../components/rarity/rarity";

export type BagItem = {
  name: string;
  glyph: string;
  rarity: Rarity;
  category: "weapon" | "armor" | "potion" | "misc";
};

export type BagGridProps = {
  items: BagItem[];
  /** `all` or one category id. The screen owns the state; the grid renders it. */
  filter?: string;
  onFilter?: (id: string) => void;
};

const FILTERS = [
  { id: "all", label: "Всё" },
  { id: "weapon", label: "Оружие" },
  { id: "armor", label: "Броня" },
  { id: "potion", label: "Зелья" },
  { id: "misc", label: "Прочее" },
];

const CELLS = 42;

/** 42 cells, 14 per row, 44 px with an 8 px gutter, and the category filters above. */
export function BagGrid({ items, filter = "all", onFilter }: BagGridProps) {
  const visible = filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <section aria-labelledby="bag-title">
      <div className="bag-head">
        <h3 id="bag-title">МЕШОК</h3>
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
            <BagCell key={index} label={item.name} filled rarity={item.rarity} category={item.category} glyph={item.glyph} />
          ) : (
            <BagCell key={index} label={`Пустая ячейка ${index + 1}`} />
          );
        })}
      </div>
    </section>
  );
}
