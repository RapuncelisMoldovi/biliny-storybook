import { GODS, godById, prayerOwner, type GodId } from "./gods";

export type Seat = 0 | 1;

export type ShrineState = {
  level: number;
  gold: number;
  yahont: number;
  /** New patrons chosen since midnight. */
  changesToday: number;
  patrons: [GodId | null, GodId | null];
  prayers: [string | null, string | null];
  /** The patron seat a new god would take. */
  seat: Seat;
  /** The prayer seat a new prayer would take. */
  prayerSeat: Seat;
  /** The god shown in the large portrait. */
  view: GodId;
  pending: GodId | null;
  note: string;
};

export type ShrineAction =
  | { type: "seat"; seat: Seat }
  | { type: "prayer-seat"; seat: Seat }
  | { type: "propose"; godId: GodId }
  | { type: "show"; godId: GodId }
  | { type: "view"; godId: GodId }
  | { type: "step"; dir: -1 | 1 }
  | { type: "confirm" }
  | { type: "cancel" }
  | { type: "release"; godId: GodId }
  | { type: "prayer"; prayerId: string };

export const SHRINE_HINT = "Одного бога можно оставить единственным: обе молитвы будут его. Нового бога выбирают раз в день за 1 златник. Ещё одна смена в тот же день — 1 яхонт.";

export function secondSeatOpens(level: number): boolean {
  return level >= 5;
}

export function shrineReducer(state: ShrineState, action: ShrineAction): ShrineState {
  switch (action.type) {
    case "seat": {
      if (action.seat === 1 && !secondSeatOpens(state.level)) {
        return { ...state, note: "Второй покровитель откроется на 5-м уровне." };
      }
      return { ...state, seat: action.seat, pending: null, note: SHRINE_HINT };
    }
    case "prayer-seat":
      return { ...state, prayerSeat: action.seat };
    case "cancel":
      return { ...state, pending: null, note: SHRINE_HINT };
    case "propose":
      return propose(state, action.godId);
    case "show": {
      const found = state.patrons.indexOf(action.godId);
      const seat = found === 0 || found === 1 ? found : state.seat;
      return { ...state, view: action.godId, seat, pending: null, note: SHRINE_HINT };
    }
    case "view":
      return { ...state, view: action.godId };
    case "step": {
      const index = GODS.findIndex((god) => god.id === state.view);
      const next = (index + action.dir + GODS.length) % GODS.length;
      const god = GODS[next];
      if (!god) return state;
      return { ...state, view: god.id };
    }
    case "confirm":
      return confirm(state);
    case "release":
      return releasePatron(state, action.godId);
    case "prayer":
      return pickPrayer(state, action.prayerId);
    default:
      return state;
  }
}

function propose(state: ShrineState, godId: GodId): ShrineState {
  const already = state.patrons.indexOf(godId);
  if (already === 0 || already === 1) {
    return { ...state, seat: already, pending: null, note: SHRINE_HINT };
  }
  if (state.seat === 1 && !secondSeatOpens(state.level)) {
    return { ...state, note: "Второй покровитель откроется на 5-м уровне." };
  }
  if (state.patrons[state.seat] == null) {
    if (state.changesToday >= 1 && state.yahont < 1) {
      return { ...state, note: "Нужен 1 яхонт." };
    }
    const patrons = [...state.patrons] as ShrineState["patrons"];
    patrons[state.seat] = godId;
    return {
      ...state,
      patrons,
      yahont: state.changesToday >= 1 ? state.yahont - 1 : state.yahont,
      changesToday: state.changesToday + 1,
      pending: null,
      note: `${godById(godId).name} стал покровителем.`,
    };
  }
  return { ...state, pending: godId, note: SHRINE_HINT };
}

function releasePatron(state: ShrineState, keepId: GodId): ShrineState {
  if (state.patrons.filter(Boolean).length < 2) {
    return { ...state, note: "Один покровитель должен остаться." };
  }
  const seat = state.patrons.findIndex((id) => id && id !== keepId);
  if (seat !== 0 && seat !== 1) return state;
  const leavingId = state.patrons[seat];
  if (!leavingId) return state;
  const patrons = [...state.patrons] as ShrineState["patrons"];
  patrons[seat] = null;
  const prayers = state.prayers.map((id) => (id && prayerOwner(id) === leavingId ? null : id)) as ShrineState["prayers"];
  return {
    ...state,
    patrons,
    prayers,
    seat,
    pending: null,
    note: `${godById(leavingId).name} больше не покровитель. Обе молитвы можно отдать одному богу.`,
  };
}

function confirm(state: ShrineState): ShrineState {
  if (!state.pending) return state;
  const extra = state.changesToday >= 1;
  if (extra && state.yahont < 1) return { ...state, note: "Нужен 1 яхонт." };
  if (!extra && state.gold < 1) return { ...state, note: "Нужен 1 златник." };
  const leaving = state.patrons[state.seat];
  const patrons = [...state.patrons] as ShrineState["patrons"];
  patrons[state.seat] = state.pending;
  const prayers = state.prayers.map((id) => (id && leaving && prayerOwner(id) === leaving ? null : id)) as ShrineState["prayers"];
  const left = leaving ? godById(leaving) : null;
  const verb = left?.gender === "f" ? "ушла" : "ушёл";
  const whose = left?.gender === "f" ? "Её" : "Его";
  return {
    ...state,
    patrons,
    prayers,
    gold: extra ? state.gold : state.gold - 1,
    yahont: extra ? state.yahont - 1 : state.yahont,
    changesToday: state.changesToday + 1,
    pending: null,
    note: `${left?.name ?? "Прежний бог"} ${verb}. ${whose} молитвы сняты.`,
  };
}

function pickPrayer(state: ShrineState, prayerId: string): ShrineState {
  const owner = prayerOwner(prayerId);
  if (!state.patrons.includes(owner)) {
    return { ...state, note: "Эта молитва откроется, когда бог станет покровителем." };
  }
  const equipped = state.prayers.indexOf(prayerId);
  if (equipped === 0 || equipped === 1) {
    const prayers = [...state.prayers] as ShrineState["prayers"];
    prayers[equipped] = null;
    return { ...state, prayers, prayerSeat: equipped, note: SHRINE_HINT };
  }
  const prayers = [...state.prayers] as ShrineState["prayers"];
  prayers[state.prayerSeat] = prayerId;
  return { ...state, prayers, note: SHRINE_HINT };
}
