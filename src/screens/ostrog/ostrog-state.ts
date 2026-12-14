import { OSTROG_ART } from "../../assets/ostrog";

export type OstrogPlaceId = "healer" | "merchant" | "priest" | "voevoda" | "tavern" | "arena";
export type OstrogMood = "night" | "day";

export type OstrogPlace = {
  id: OstrogPlaceId;
  name: string;
  navSub: string;
  role: string;
  slotId: string;
  portrait?: string;
  artCaption: string;
  quote: string;
  desc: string;
  mvp: boolean;
  pinLeft: string;
  pinTop: string;
};

export const OSTROG_PLACES: OstrogPlace[] = [
  {
    id: "healer",
    name: "Знахарь",
    navSub: "Изба · полное лечение",
    role: "Лечебница · травы и заговоры",
    slotId: "npc_healer",
    portrait: OSTROG_ART.healer,
    artCaption: "Знахарь у очага",
    quote: "«Садись ближе к очагу, Ведагор. Полынь да ключевая вода снимут любую хворь без платы».",
    desc: "Омывает раны живой водой, перевязывает порезы и восстанавливает здоровье и дух полностью и бесплатно.",
    mvp: true,
    pinLeft: "29%",
    pinTop: "49%",
  },
  {
    id: "merchant",
    name: "Торговец",
    navSub: "Ряд · торговля и продажа",
    role: "Торговый ряд · лавка Микулы",
    slotId: "npc_merchant",
    portrait: OSTROG_ART.merchant,
    artCaption: "Купец Микула за прилавком",
    quote: "«Подходи, добрый человек! Твои трофеи по честной цене приму — сорок от ста».",
    desc: "Скупает добычу с вылазок за 40% цены и открывает разбор мешка. Массовая продажа работает на листе героя.",
    mvp: true,
    pinLeft: "57.5%",
    pinTop: "49%",
  },
  {
    id: "priest",
    name: "Жрец",
    navSub: "Капище · покровители и молитвы",
    role: "Святилище · капище богов",
    slotId: "npc_priest",
    portrait: OSTROG_ART.priest,
    artCaption: "Жрица у требного огня",
    quote: "«Огонь в капище не гаснет. Поклонись старым богам, коли хочешь вернуться живым из чащи».",
    desc: "Хранит святилище шести богов в Остроге. Вход ведёт в Капище, где выбирают покровителей и две молитвы.",
    mvp: true,
    pinLeft: "70.5%",
    pinTop: "35%",
  },
  {
    id: "voevoda",
    name: "Воевода",
    navSub: "Ворота · экран позже",
    role: "Ворота · стража и будущие дела",
    slotId: "npc_voevoda",
    portrait: OSTROG_ART.voevoda,
    artCaption: "Воевода у въездных ворот",
    quote: "«Держу ворота Острога на запоре. Вылазки выбирай на карте Заречья — там вся дорога открыта».",
    desc: "Охраняет ворота и собирает вести с трактов. Поручения у воеводы появятся после MVP.",
    mvp: false,
    pinLeft: "42.5%",
    pinTop: "30%",
  },
  {
    id: "tavern",
    name: "Харчевня",
    navSub: "Постой и слухи · экран позже",
    role: "Постой · тепло, стол и разговоры",
    slotId: "npc_tavern",
    portrait: OSTROG_ART.tavern,
    artCaption: "Корчмарь за стойкой",
    quote: "«За тяжёлой дубовой дверью трещат поленья, пахнет печёным хлебом, а зал пока пуст».",
    desc: "Место для отдыха, слухов и встреч с другими путниками. Появится в будущих обновлениях.",
    mvp: false,
    pinLeft: "87%",
    pinTop: "28%",
  },
  {
    id: "arena",
    name: "Судья арены",
    navSub: "Ристалище · экран позже",
    role: "Ристалище · поединки игроков",
    slotId: "npc_arena",
    portrait: OSTROG_ART.arena,
    artCaption: "Судья арены в личине",
    quote: "«Круг ещё не размечен, ратник. Когда ударит колокол ристалища, здесь сойдутся равные по силе».",
    desc: "Сводит бойцов на поединках игроков (PvP) и называет условия схватки. Откроется после MVP.",
    mvp: false,
    pinLeft: "77.5%",
    pinTop: "72%",
  },
];

export function ostrogPlaceById(id: OstrogPlaceId): OstrogPlace {
  return OSTROG_PLACES.find((place) => place.id === id) ?? OSTROG_PLACES[0]!;
}

export type OstrogState = {
  mood: OstrogMood;
  place: OstrogPlaceId;
  hp: { value: number; max: number };
  sp: { value: number; max: number };
  bagCount: number;
  silverLabel: string;
  freePoints: number;
  patronsLabel: string;
  prayersLabel: string;
  note: string;
};

export type OstrogAction =
  | { type: "mood"; mood: OstrogMood }
  | { type: "select"; place: OstrogPlaceId }
  | { type: "heal" };

export const OSTROG_HINT = "Нажми на маркер на панораме или на место в списке справа, чтобы осмотреть его.";

export function ostrogReducer(state: OstrogState, action: OstrogAction): OstrogState {
  switch (action.type) {
    case "mood":
      return { ...state, mood: action.mood };
    case "select":
      return { ...state, place: action.place };
    case "heal": {
      const wounded = state.hp.value < state.hp.max || state.sp.value < state.sp.max;
      if (!wounded) return state;
      return {
        ...state,
        hp: { ...state.hp, value: state.hp.max },
        sp: { ...state.sp, value: state.sp.max },
        note: `Знахарь омыл раны травами: ${state.hp.max}/${state.hp.max} ХП и ${state.sp.max}/${state.sp.max} Духа.`,
      };
    }
  }
}
