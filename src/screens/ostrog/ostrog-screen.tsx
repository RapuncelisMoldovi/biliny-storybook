import { Button } from "../../components/button/button";
import { ScreenShell } from "../shell";
import "../screens.css";

const PLACES = [
  { id: "merchant", title: "Торговец", text: "Купить и продать снаряжение. Продажа — 40% цены." },
  { id: "pantheon", title: "Капище", text: "Сменить покровителя. Две молитвы, один зарок." },
  { id: "board", title: "Доска вылазок", text: "Три места. Силы тратятся на переходы." },
  { id: "hero", title: "Лист героя", text: "Снаряжение, мешок и характеристики." },
];

/** «Острог»: the only safe screen, and the hub every session starts from. */
export function OstrogScreen() {
  return (
    <ScreenShell title="Острог" sub="Единственное безопасное место. Здесь лечат, торгуют и ждут.">
      <div className="hub-grid">
        {PLACES.map((place) => (
          <section className="hub-card" key={place.id}>
            <div>
              <h2>{place.title}</h2>
              <p>{place.text}</p>
            </div>
            <Button size="sm" variant="ghost" href={`#${place.id}`}>
              Открыть
            </Button>
          </section>
        ))}
      </div>
    </ScreenShell>
  );
}
