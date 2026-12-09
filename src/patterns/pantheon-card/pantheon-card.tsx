import { Button } from "../../components/button/button";
import { Chip } from "../../components/chip/chip";

export type PantheonCardProps = {
  god: string;
  boon: string;
  prayers: string[];
  selected?: boolean;
  locked?: boolean;
  onSelect?: () => void;
};

/** One patron on the Капище screen: name, boon, the two prayers and the state. */
export function PantheonCard({ god, boon, prayers, selected = false, locked = false, onSelect }: PantheonCardProps) {
  return (
    <article className="pantheon-card" data-selected={selected || undefined} aria-label={god}>
      <h3>{god}</h3>
      <p>{boon}</p>
      <div className="sb-row" style={{ gap: 4 }}>
        {prayers.map((prayer) => (
          <Chip key={prayer} tone="blue">
            {prayer}
          </Chip>
        ))}
      </div>
      <Button
        size="sm"
        variant={selected ? "ghost" : "primary"}
        disabled={locked}
        onClick={onSelect}
        style={{ marginTop: 8 }}
      >
        {locked ? "Недоступен" : selected ? "Покровитель" : "Выбрать"}
      </Button>
    </article>
  );
}
