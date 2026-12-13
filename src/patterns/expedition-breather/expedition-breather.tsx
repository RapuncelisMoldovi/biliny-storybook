import { Bar } from "../../components/bar/bar";
import { Button } from "../../components/button/button";
import { CarvedFrame } from "../../components/carved-frame/carved-frame";
import "./expedition-breather.css";

export type ExpeditionBreatherProps = {
  fightDone: number;
  totalFights: number;
  hp: { value: number; max: number };
  sp: { value: number; max: number };
  nextEnemyName: string;
  nextEnemyMeta: string;
  potionsLeft: number;
  onDrinkPotion?: () => void;
  onAbort?: () => void;
  onNextFight?: () => void;
};

/** Breather screen between expedition fights (+15% HP, +10 Духа, optional shared potion). */
export function ExpeditionBreather({
  fightDone,
  totalFights,
  hp,
  sp,
  nextEnemyName,
  nextEnemyMeta,
  potionsLeft,
  onDrinkPotion,
  onAbort,
  onNextFight,
}: ExpeditionBreatherProps) {
  const canDrink = potionsLeft > 0 && hp.value < hp.max;

  return (
    <div className="breather">
      <CarvedFrame label="Привал между боями">
        <div className="breather__frame">
          <div className="breather__head">
            <div>
              <p className="breather__kicker">
                Бой {fightDone} из {totalFights} завершён
              </p>
              <h1>Короткий привал</h1>
            </div>
            <span className="breather__recovery">+15% ХП · +10 Духа</span>
          </div>

          <div className="breather__bars">
            <div className="breather__meter">
              <div className="breather__row">
                <span>Здоровье</span>
                <b className="num">
                  {hp.value} / {hp.max}
                </b>
              </div>
              <Bar kind="hp" value={hp.value} max={hp.max} />
            </div>
            <div className="breather__meter">
              <div className="breather__row">
                <span>Дух</span>
                <b className="num">
                  {sp.value} / {sp.max}
                </b>
              </div>
              <Bar kind="sp" value={sp.value} max={sp.max} />
            </div>
          </div>

          <div className="breather__next">
            <span className="breather__next-kicker">Впереди</span>
            <strong className="breather__next-name">{nextEnemyName}</strong>
            <span className="breather__next-meta">{nextEnemyMeta}</span>
          </div>

          <div className="breather__actions">
            <Button disabled={!canDrink} onClick={onDrinkPotion}>
              {potionsLeft > 0
                ? `Выпить зелье (+30 ХП · осталось ${potionsLeft})`
                : "Зелий не осталось"}
            </Button>
            <div className="breather__spacer" />
            <Button onClick={onAbort}>Прервать вылазку</Button>
            <Button variant="gold" size="lg" onClick={onNextFight}>
              К следующему бою
            </Button>
          </div>
        </div>
      </CarvedFrame>
    </div>
  );
}
