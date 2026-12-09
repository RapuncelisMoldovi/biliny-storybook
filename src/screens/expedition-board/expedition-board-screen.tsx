import { Button } from "../../components/button/button";
import { ScreenShell } from "../shell";
import "../screens.css";

const LOCATIONS = [
  { name: "Заброшенная весь", meta: "ур. 1–3 · 3 боя · 1 сила за переход", locked: false },
  { name: "Тихий бор", meta: "ур. 3–6 · 3 боя · 2 силы за переход", locked: false },
  { name: "Курган", meta: "ур. 6–10 · 3 боя · 3 силы за переход", locked: true },
];

/** «Доска вылазок»: where the session actually happens. */
export function ExpeditionBoardScreen() {
  return (
    <ScreenShell title="Доска вылазок" sub="Три места. Силы тратятся на переходы, а не на бои.">
      <div className="stack" style={{ maxWidth: 720 }}>
        {LOCATIONS.map((location) => (
          <div className="location-row" key={location.name}>
            <div className="location-row__info">
              <span className="location-row__name">{location.name}</span>
              <span className="location-row__meta">{location.meta}</span>
            </div>
            <Button variant={location.locked ? "ghost" : "primary"} disabled={location.locked}>
              {location.locked ? "Закрыто до ур. 6" : "Идти"}
            </Button>
          </div>
        ))}
      </div>
    </ScreenShell>
  );
}
