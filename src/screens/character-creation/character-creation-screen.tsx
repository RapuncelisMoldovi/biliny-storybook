import { Button } from "../../components/button/button";
import { ScreenShell } from "../shell";
import "../screens.css";

const CLASSES = [
  { id: "ratnik", name: "Ратник", text: "Сила и броня. Надёжный удар и стойкость в долгом бою." },
  { id: "strelets", name: "Стрелец", text: "Ловкость и крит. Бьёт первым и уходит из-под ответа." },
  { id: "plastun", name: "Пластун", text: "Воля и уклонение. Читает повадку и бьёт в паузу." },
  { id: "volhv", name: "Волхв", text: "Ум и молитвы. Слабее в кулаке, сильнее в слове." },
];

export type CharacterCreationProps = {
  selected?: string;
};

/** «Сотворение героя»: four classes, then a name. */
export function CharacterCreationScreen({ selected = "ratnik" }: CharacterCreationProps) {
  return (
    <ScreenShell title="Сотворение героя" sub="Выбери путь. Потом назови имя — и в Острог." back={undefined}>
      <div className="stack">
        <div className="class-grid">
          {CLASSES.map((entry) => (
            <button key={entry.id} type="button" className="class-card" aria-pressed={entry.id === selected}>
              <b>{entry.name}</b>
              <span>{entry.text}</span>
            </button>
          ))}
        </div>
        <label className="field" style={{ width: 360 }}>
          <span className="field__label">Имя героя</span>
          <input className="field__input" name="hero" defaultValue="Ведагор" />
        </label>
        <Button variant="primary" size="lg" style={{ alignSelf: "flex-start" }}>
          Войти в Острог
        </Button>
      </div>
    </ScreenShell>
  );
}
