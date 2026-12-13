import { useReducer } from "react";
import { HERO_ART } from "../../assets/hero";
import { OSTROG_ART } from "../../assets/ostrog";
import { ArtSlot } from "../../components/art-slot/art-slot";
import { Bar } from "../../components/bar/bar";
import { Button } from "../../components/button/button";
import { KnotDivider } from "../../components/knot-divider/knot-divider";
import { Panel } from "../../components/panel/panel";
import {
  OSTROG_HINT,
  OSTROG_PLACES,
  ostrogPlaceById,
  ostrogReducer,
  type OstrogMood,
  type OstrogPlaceId,
  type OstrogState,
} from "./ostrog-state";
import "./ostrog-screen.css";

export type OstrogScreenProps = {
  mood?: OstrogMood;
  selectedPlace?: OstrogPlaceId;
  hp?: { value: number; max: number };
  sp?: { value: number; max: number };
  bagCount?: number;
  silverLabel?: string;
  freePoints?: number;
  patronsLabel?: string;
  prayersLabel?: string;
  onOpenMerchant?: () => void;
  onOpenShrine?: () => void;
  onOpenHero?: () => void;
};

const DEFAULT_STATE: OstrogState = {
  mood: "night",
  place: "healer",
  hp: { value: 140, max: 140 },
  sp: { value: 30, max: 30 },
  bagCount: 18,
  silverLabel: "2 зл 50 ср",
  freePoints: 4,
  patronsLabel: "Перун · Мокошь",
  prayersLabel: "Громовой удар · Пряжа",
  note: OSTROG_HINT,
};

/**
 * Острог Заречья: safe city hub mirrored from `prototype/screens/ostrog.html`.
 * Day/night panorama with six pins, 2:3 NPC portrait stage, hero rest card, and place list.
 */
export function OstrogScreen({
  mood = DEFAULT_STATE.mood,
  selectedPlace = DEFAULT_STATE.place,
  hp = DEFAULT_STATE.hp,
  sp = DEFAULT_STATE.sp,
  bagCount = DEFAULT_STATE.bagCount,
  silverLabel = DEFAULT_STATE.silverLabel,
  freePoints = DEFAULT_STATE.freePoints,
  patronsLabel = DEFAULT_STATE.patronsLabel,
  prayersLabel = DEFAULT_STATE.prayersLabel,
  onOpenMerchant,
  onOpenShrine,
  onOpenHero,
}: OstrogScreenProps) {
  const [state, dispatch] = useReducer(ostrogReducer, {
    ...DEFAULT_STATE,
    mood,
    place: selectedPlace,
    hp,
    sp,
    bagCount,
    silverLabel,
    freePoints,
    patronsLabel,
    prayersLabel,
  });

  const place = ostrogPlaceById(state.place);
  const needHeal = state.hp.value < state.hp.max || state.sp.value < state.sp.max;

  const renderPrimaryAction = () => {
    if (place.id === "healer") {
      return (
        <Button
          wide
          size="lg"
          variant="gold"
          disabled={!needHeal}
          onClick={() => dispatch({ type: "heal" })}
        >
          {needHeal ? "Исцелить полностью" : "Силы восстановлены"}
        </Button>
      );
    }
    if (place.id === "merchant") {
      return (
        <Button wide size="lg" variant="gold" onClick={onOpenMerchant}>
          Открыть торговлю
        </Button>
      );
    }
    if (place.id === "priest") {
      return (
        <Button wide size="lg" variant="gold" onClick={onOpenShrine}>
          Войти в капище
        </Button>
      );
    }
    return (
      <Button wide size="lg" disabled>
        Появится после MVP
      </Button>
    );
  };

  return (
    <div className="ostrog" data-mood={state.mood}>
      <main className="ostrog__main" aria-label="Острог Заречья">
        <Panel className="ostrog__banner" label="Панорама Острога">
          <div className="ostrog__header">
            <div>
              <p className="ostrog__kicker">Заречье · безопасный город</p>
              <h1>Острог Заречья</h1>
            </div>
            <p className="ostrog__subtitle">Частокол, ворота и шесть мест привала</p>
          </div>

          <div className="ostrog-viewport">
            <img
              src={OSTROG_ART.night}
              alt="Ночная панорама Острога Заречья"
              className="ostrog-panorama"
            />
            <img
              src={OSTROG_ART.day}
              alt="Дневная панорама Острога Заречья"
              className="ostrog-panorama ostrog-panorama--day"
            />
            <div className="ostrog-vignette" aria-hidden="true" />

            <div className="ostrog-mood" role="group" aria-label="Освещение Острога">
              <button
                type="button"
                className="ostrog-mood__btn"
                aria-pressed={state.mood === "night"}
                onClick={() => dispatch({ type: "mood", mood: "night" })}
              >
                Ночной дозор
              </button>
              <button
                type="button"
                className="ostrog-mood__btn"
                aria-pressed={state.mood === "day"}
                onClick={() => dispatch({ type: "mood", mood: "day" })}
              >
                Золотой час
              </button>
            </div>

            {OSTROG_PLACES.map((item) => {
              const active = item.id === state.place;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`ostrog-pin${item.mvp ? "" : " ostrog-pin--later"}`}
                  style={{ left: item.pinLeft, top: item.pinTop }}
                  aria-pressed={active}
                  onClick={() => dispatch({ type: "select", place: item.id })}
                >
                  <span className="ostrog-pin__diamond" aria-hidden="true" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          <div className="ostrog__foot-note">
            <p className="ostrog__note" role="status">
              {state.note}
            </p>
            <p className="ostrog__note">Действие подтверждается кнопкой в карточке места.</p>
          </div>
        </Panel>

        <div className="ostrog__lower">
          <Panel className="ostrog-stage" label="Сцена выбранного места">
            <div className="ostrog-npc-frame">
              {place.portrait ? (
                <div className="ostrog-npc-media">
                  <img src={place.portrait} alt={place.artCaption} className="ostrog-npc-img" />
                </div>
              ) : (
                <ArtSlot
                  id={place.slotId}
                  width={264}
                  height={396}
                  label={place.artCaption}
                  className="ostrog-npc-slot"
                />
              )}
              <div className="ostrog-npc-caption">{place.artCaption}</div>
            </div>

            <div className="ostrog-stage__body">
              <div>
                <p className="ostrog__kicker">{place.role}</p>
                <h2 className="ostrog-stage__name">{place.name}</h2>
                <blockquote className="ostrog-quote">{place.quote}</blockquote>
                <p className="ostrog-desc">{place.desc}</p>

                <div style={{ margin: "16px 0" }}>
                  <KnotDivider />
                </div>

                <div className="ostrog-detail">
                  {place.id === "healer" ? (
                    <>
                      <div className="ostrog-detail__top">
                        <span className="ostrog-detail__title">Бесплатное полное лечение</span>
                        <span className={`ostrog-tag${needHeal ? " ostrog-tag--green" : ""}`}>
                          {needHeal ? "Требуется лечение" : "Силы полны"}
                        </span>
                      </div>
                      <div className="ostrog-detail__line num">
                        Здоровье: {state.hp.value}/{state.hp.max} → {state.hp.max}/{state.hp.max} · Дух:{" "}
                        {state.sp.value}/{state.sp.max} → {state.sp.max}/{state.sp.max}
                      </div>
                      <div className="ostrog-detail__meta">Стоимость: Бесплатно</div>
                    </>
                  ) : place.id === "merchant" ? (
                    <>
                      <div className="ostrog-detail__top">
                        <span className="ostrog-detail__title">Торговля и разбор мешка</span>
                        <span className="ostrog-tag">Скупка за 40%</span>
                      </div>
                      <div className="ostrog-detail__line num">
                        В мешке: {state.bagCount} / 50 предметов · доступна скупка добычи
                      </div>
                      <div className="ostrog-detail__meta num">В кошельке: {state.silverLabel}</div>
                    </>
                  ) : place.id === "priest" ? (
                    <>
                      <div className="ostrog-detail__top">
                        <span className="ostrog-detail__title">Капище шести богов</span>
                        <span className="ostrog-tag ostrog-tag--gold">Открыто</span>
                      </div>
                      <div className="ostrog-detail__line">Покровители: {state.patronsLabel}</div>
                      <div className="ostrog-detail__meta">Молитвы в бою: {state.prayersLabel}</div>
                    </>
                  ) : (
                    <>
                      <div className="ostrog-detail__top">
                        <span className="ostrog-detail__title">{place.name}</span>
                        <span className="ostrog-tag">экран позже</span>
                      </div>
                      <div className="ostrog-detail__line">
                        Ориентир Острога для будущих глав; в MVP здесь нет отдельного экрана.
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div>
                {renderPrimaryAction()}
                <p className="ostrog-subnote">
                  {place.id === "healer"
                    ? needHeal
                      ? "Восстанавливает полное здоровье и Дух без платы"
                      : "Здоровье и Дух уже на максимуме"
                    : place.id === "merchant"
                      ? "Лавка 19 предметов и продажа вещей из мешка за 40%"
                      : place.id === "priest"
                        ? "Возврат из Капища ведёт обратно в Острог"
                        : "Выбери Знахаря, Торговца или Жреца для активных действий"}
                </p>
              </div>
            </div>
          </Panel>

          <aside className="ostrog__aside" aria-label="Привал и места Острога">
            <Panel className="ostrog-rest" label="Состояние на привале">
              <div className="ostrog-rest__hero">
                <ArtSlot
                  id="portrait_ratnik"
                  width={56}
                  height={56}
                  src={HERO_ART.portrait}
                  label="Портрет героя"
                />
                <div className="ostrog-rest__meta">
                  <div className="ostrog-rest__name-row">
                    <h2>Ведагор</h2>
                    <span className="ostrog-rest__cls">Ратник · ур. 5</span>
                  </div>
                  <div className="ostrog-rest__patrons">Покровители: {state.patronsLabel}</div>
                </div>
              </div>

              <div className="ostrog-meter">
                <div className="ostrog-meter__row">
                  <span>Здоровье</span>
                  <b className="num">
                    {state.hp.value} / {state.hp.max}
                  </b>
                </div>
                <Bar kind="hp" value={state.hp.value} max={state.hp.max} />
              </div>

              <div className="ostrog-meter">
                <div className="ostrog-meter__row">
                  <span>Дух</span>
                  <b className="num">
                    {state.sp.value} / {state.sp.max}
                  </b>
                </div>
                <Bar kind="sp" value={state.sp.value} max={state.sp.max} />
              </div>

              <Button wide onClick={onOpenHero}>
                Лист героя и мешок · {state.freePoints} очк.
              </Button>

              <div className="ostrog-rest__foot">
                Безопасный город: здесь не нападают враги. Выход на карту стоит 0 Сил.
              </div>
            </Panel>

            <Panel className="ostrog-nav" label="Места в Остроге">
              <h3>Места в Остроге</h3>
              {OSTROG_PLACES.map((item) => {
                const active = item.id === state.place;
                let tag = "";
                let tagCls = "ostrog-tag";
                if (item.id === "healer") {
                  tag = needHeal ? "Ранен" : "Здоров";
                  if (needHeal) tagCls = "ostrog-tag ostrog-tag--green";
                } else if (!item.mvp) {
                  tag = "экран позже";
                } else if (item.id === "priest") {
                  tag = "2 покр.";
                  tagCls = "ostrog-tag ostrog-tag--gold";
                }
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="ostrog-place-btn"
                    aria-pressed={active}
                    onClick={() => dispatch({ type: "select", place: item.id })}
                  >
                    <span className="ostrog-place-btn__text">
                      <span className="ostrog-place-btn__title">{item.name}</span>
                      <span className="ostrog-place-btn__sub">{item.navSub}</span>
                    </span>
                    {tag ? <span className={tagCls}>{tag}</span> : null}
                  </button>
                );
              })}
            </Panel>
          </aside>
        </div>
      </main>
    </div>
  );
}
