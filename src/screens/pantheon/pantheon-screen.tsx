import { PantheonCard } from "../../patterns/pantheon-card/pantheon-card";
import { ScreenShell } from "../shell";
import "../screens.css";

const GODS = [
  { god: "Перун", boon: "Громовой удар: критический удар бьёт второго врага молнией.", prayers: ["Пряжа", "Сглаз"], selected: true },
  { god: "Мокошь", boon: "Пряжа судьбы: первый промах в бою не считается.", prayers: ["Оберег", "Ворожба"] },
  { god: "Велес", boon: "Скрытый путь: первый раунд боя враг тебя не замечает.", prayers: ["Навет", "Оборот"], locked: true },
];

/** «Капище»: patrons, their boons and the two prayers each grants. */
export function PantheonScreen() {
  return (
    <ScreenShell title="Капище" sub="Покровитель даёт зарок и две молитвы. Смена — до следующей вылазки.">
      <div className="sb-row" style={{ alignItems: "flex-start", gap: 16 }}>
        {GODS.map((entry) => (
          <PantheonCard key={entry.god} {...entry} />
        ))}
      </div>
    </ScreenShell>
  );
}
