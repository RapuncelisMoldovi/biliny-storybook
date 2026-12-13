import { useReducer } from "react";
import { Button } from "../../components/button/button";
import "../../components/panel/panel.css";
import { GODS, godById, prayerById, type GodId } from "./gods";
import { SHRINE_HINT, shrineReducer, secondSeatOpens, type ShrineState } from "./shrine-state";
import "./shrine-screen.css";

export type ShrineScreenProps = {
  level?: number;
  gold?: number;
  patrons?: ShrineState["patrons"];
  prayers?: ShrineState["prayers"];
};

const OPEN: ShrineState = {
  level: 5,
  gold: 2,
  yahont: 0,
  changesToday: 0,
  patrons: ["perun", "mokosh"],
  prayers: ["perun-strike", "mokosh-yarn"],
  seat: 1,
  prayerSeat: 0,
  view: "perun",
  pending: null,
  note: SHRINE_HINT,
};

export function ShrineScreen({
  level = OPEN.level,
  gold = OPEN.gold,
  patrons = OPEN.patrons,
  prayers = OPEN.prayers,
}: ShrineScreenProps) {
  const [state, dispatch] = useReducer(shrineReducer, { ...OPEN, level, gold, patrons, prayers });
  const god = godById(state.view);
  const index = GODS.findIndex((item) => item.id === god.id);
  const pendingGod = state.pending ? godById(state.pending) : null;
  const leaving = state.patrons[state.seat];
  const leavingGod = leaving ? godById(leaving) : null;
  const patronIndex = state.patrons.indexOf(god.id);
  const isPatron = patronIndex === 0 || patronIndex === 1;
  const lockedSeat = state.seat === 1 && !secondSeatOpens(state.level);
  const seatEmpty = state.patrons[state.seat] == null;

  return (
    <div className="shrine" data-god={god.id}>
      <main className="shrine__main">
        <header className="shrine__top">
          <div className="shrine__intro">
            <p className="shrine__kicker">Острог</p>
            <h1>Капище</h1>
            <p className="shrine__note" role="status">{state.note}</p>
          </div>
          <div className="shrine-thumbs" aria-label="Выбранные покровители">
            {([0, 1] as const).map((seat) => {
              const locked = seat === 1 && !secondSeatOpens(state.level);
              const godId = state.patrons[seat];
              const patron = godId ? godById(godId) : null;
              return (
                <button
                  key={seat}
                  type="button"
                  className={patron ? "shrine-thumb shrine-thumb--filled" : "shrine-thumb"}
                  aria-pressed={state.seat === seat}
                  disabled={locked}
                  onClick={() => (patron ? dispatch({ type: "show", godId: patron.id }) : dispatch({ type: "seat", seat }))}
                >
                  {patron ? (
                    <>
                      <span className="shrine-thumb__frame">
                        <img className="shrine-thumb__art" src={patron.icon} alt="" />
                      </span>
                      <span>
                        <span className="shrine-thumb__kicker">Место {seat === 0 ? "I" : "II"}</span>
                        <b>{patron.name}</b>
                        <span>{patron.passive}</span>
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="shrine-thumb__frame shrine-thumb__frame--empty" />
                      <span>{locked ? "Откроется на 5-м уровне" : "Место свободно"}</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </header>

        {pendingGod && leavingGod ? (
          <div className="shrine__confirm">
            <span>Сменить {leavingGod.nameTo} на {pendingGod.nameTo} за {state.changesToday >= 1 ? "1 яхонт" : "1 златник"}?</span>
            <Button variant="gold" disabled={state.changesToday >= 1 ? state.yahont < 1 : state.gold < 1} onClick={() => dispatch({ type: "confirm" })}>Сменить</Button>
            <Button onClick={() => dispatch({ type: "cancel" })}>Оставить</Button>
          </div>
        ) : null}

        <div className="shrine-stage">
          <section className="sanctuary-stage" aria-label="Портрет бога">
            <svg className="ritual-ring-outer" viewBox="0 0 200 200" fill="none" aria-hidden="true">
              <circle cx="100" cy="100" r="92" stroke="var(--deity-accent)" strokeWidth="1" strokeDasharray="8 4" />
              <circle cx="100" cy="100" r="82" stroke="var(--deity-secondary)" strokeWidth="1" />
            </svg>
            <svg className="ritual-ring-inner" viewBox="0 0 200 200" fill="none" aria-hidden="true">
              <circle cx="100" cy="100" r="90" stroke="var(--deity-accent)" strokeWidth="1" strokeDasharray="4 8" />
            </svg>
            <div className="incense-wisp" style={{ left: "12%" }} aria-hidden="true" />
            <div className="incense-wisp" style={{ left: "44%", animationDelay: "3s" }} aria-hidden="true" />
            <div className="incense-wisp" style={{ right: "16%", animationDelay: "6s" }} aria-hidden="true" />
            <div className="shrine-art">
              <img src={god.portrait} alt="" />
              <div className="shrine-art__shade" />
              <div className="shrine-art__nav shrine-art__nav--prev">
                <Button square aria-label="Предыдущий бог" onClick={() => dispatch({ type: "step", dir: -1 })}>◄</Button>
              </div>
              <div className="shrine-art__nav shrine-art__nav--next">
                <Button square aria-label="Следующий бог" onClick={() => dispatch({ type: "step", dir: 1 })}>►</Button>
              </div>
              <div className="shrine-art__caption">
                <img src={god.icon} alt="" />
                <div>
                  <b>
                    {god.name}
                    {isPatron ? <span className="shrine-patron-tag">Покровитель {patronIndex === 0 ? "I" : "II"}</span> : null}
                  </b>
                  <span>{index + 1} / {GODS.length} · {god.domain}</span>
                </div>
              </div>
            </div>
            <div className="pantheon-bar" aria-label="Боги пантеона">
              {GODS.map((item, itemIndex) => (
                <button key={item.id} type="button" aria-current={item.id === god.id} onClick={() => dispatch({ type: "view", godId: item.id as GodId })}>
                  <span>{itemIndex + 1}</span>
                  <img src={item.icon} alt="" />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="panel shrine-detail" aria-label="Описание бога">
            <div className="shrine-detail__name">
              <img src={god.icon} alt="" />
              <div>
                <h2>{god.name}</h2>
                <p>{god.domain}</p>
              </div>
            </div>
            <p className="shrine-detail__boon">Дар: {god.passive}</p>
            <p className="shrine-detail__label">Молитвы</p>
            <ul>
              {god.prayers.map((prayer) => {
                const equipped = state.prayers.includes(prayer.id);
                return (
                  <li key={prayer.id}>
                    <button type="button" aria-pressed={equipped} disabled={!isPatron} onClick={() => dispatch({ type: "prayer", prayerId: prayer.id })}>
                      <b>{prayer.name}</b>
                      <span>{prayer.effect}</span>
                      <span>{prayer.cost} · {prayer.cooldown}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="shrine-detail__label">В бою</p>
            <div className="shrine-loadout">
              {([0, 1] as const).map((seat) => {
                const id = state.prayers[seat];
                const prayer = id ? prayerById(id) : null;
                return (
                  <div key={seat} className="shrine-slot" data-current={state.prayerSeat === seat || undefined}>
                    <button type="button" aria-pressed={state.prayerSeat === seat} onClick={() => dispatch({ type: "prayer-seat", seat })}>
                      <span className="shrine-slot__kicker">Слот {seat + 1}</span>
                      <b>{prayer ? prayer.name : "Пусто"}</b>
                    </button>
                    {prayer ? (
                      <Button size="sm" aria-label="Снять молитву" onClick={() => dispatch({ type: "prayer", prayerId: prayer.id })}>✕</Button>
                    ) : null}
                  </div>
                );
              })}
            </div>
            <p className="shrine-detail__hint">
              {leavingGod ? `Место ${state.seat === 0 ? "I" : "II"} сейчас занимает ${leavingGod.name}.` : "Новый бог займёт свободное место."}
            </p>
            {isPatron && state.patrons.filter(Boolean).length > 1 ? (
              <Button wide onClick={() => dispatch({ type: "release", godId: god.id })}>Оставить одного</Button>
            ) : isPatron ? (
              <p className="shrine-detail__state">Уже с тобой. Обе молитвы могут быть его.</p>
            ) : lockedSeat && seatEmpty ? (
              <Button wide disabled>Второй покровитель откроется на 5-м уровне</Button>
            ) : (
              <Button wide variant="gold" onClick={() => dispatch({ type: "propose", godId: god.id })}>
                {seatEmpty
                  ? state.changesToday >= 1 ? "Взять · 1 ях" : "Взять покровителем"
                  : state.changesToday >= 1 ? "Сменить · 1 ях" : "Сменить · 1 зл"}
              </Button>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
