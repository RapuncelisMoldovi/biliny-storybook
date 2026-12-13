import mokoshIcon from "../../assets/gods/mokosh.png";
import mokoshPortrait from "../../assets/gods/mokosh.jpg";
import moranaIcon from "../../assets/gods/morana.png";
import moranaPortrait from "../../assets/gods/morana.jpg";
import perunIcon from "../../assets/gods/perun.png";
import perunPortrait from "../../assets/gods/perun.jpg";
import stribogIcon from "../../assets/gods/stribog.png";
import stribogPortrait from "../../assets/gods/stribog.jpg";
import svarogIcon from "../../assets/gods/svarog.png";
import svarogPortrait from "../../assets/gods/svarog.jpg";
import velesIcon from "../../assets/gods/veles.png";
import velesPortrait from "../../assets/gods/veles.jpg";

export type GodId = "perun" | "mokosh" | "veles" | "morana" | "svarog" | "stribog";

export type Prayer = {
  id: string;
  name: string;
  effect: string;
  cost: string;
  cooldown: string;
};

export type God = {
  id: GodId;
  name: string;
  /** Accusative, for «сменить на …». */
  nameTo: string;
  gender: "m" | "f";
  domain: string;
  passive: string;
  prayers: readonly [Prayer, Prayer];
  portrait: string;
  icon: string;
};

/** Display copy for the six patrons. Numbers follow gods-and-prayers; this screen does not resolve them. */
export const GODS: readonly God[] = [
  {
    id: "perun",
    name: "Перун",
    nameTo: "Перуна",
    gender: "m",
    domain: "гром и война",
    passive: "+5% к урону",
    portrait: perunPortrait,
    icon: perunIcon,
    prayers: [
      { id: "perun-strike", name: "Громовой удар", effect: "110% маг. урона, игнор брони", cost: "10 Духа", cooldown: "кд 3" },
      { id: "perun-oath", name: "Клятва", effect: "+30% урона на 3 раунда", cost: "10 Духа", cooldown: "кд 4" },
    ],
  },
  {
    id: "mokosh",
    name: "Мокошь",
    nameTo: "Мокошь",
    gender: "f",
    domain: "судьба и лечение",
    passive: "+15% к получаемому лечению",
    portrait: mokoshPortrait,
    icon: mokoshIcon,
    prayers: [
      { id: "mokosh-yarn", name: "Пряжа", effect: "лечит 25% здоровья", cost: "8 Духа", cooldown: "кд 3" },
      { id: "mokosh-thread", name: "Нить судьбы", effect: "снимает один вред и щит на 20% здоровья, 2 раунда", cost: "10 Духа", cooldown: "кд 4" },
    ],
  },
  {
    id: "veles",
    name: "Велес",
    nameTo: "Велеса",
    gender: "m",
    domain: "навь и хитрость",
    passive: "+10 к максимуму Духа",
    portrait: velesPortrait,
    icon: velesIcon,
    prayers: [
      { id: "veles-whisper", name: "Навий шёпот", effect: "враг бьёт на 25% слабее, 3 раунда", cost: "8 Духа", cooldown: "кд 3" },
      { id: "veles-hex", name: "Сглаз", effect: "враг получает +20% урона, 3 раунда", cost: "8 Духа", cooldown: "кд 3" },
    ],
  },
  {
    id: "morana",
    name: "Морана",
    nameTo: "Морану",
    gender: "f",
    domain: "зима и смерть",
    passive: "+5% к шансу крита",
    portrait: moranaPortrait,
    icon: moranaIcon,
    prayers: [
      { id: "morana-frost", name: "Стужа", effect: "90% маг. урона и −10 приоритета, 2 раунда", cost: "10 Духа", cooldown: "кд 3" },
      { id: "morana-chill", name: "Хлад", effect: "80% маг. урона и 15% здоровья себе", cost: "10 Духа", cooldown: "кд 4" },
    ],
  },
  {
    id: "svarog",
    name: "Сварог",
    nameTo: "Сварога",
    gender: "m",
    domain: "огонь и горн",
    passive: "+2 брони",
    portrait: svarogPortrait,
    icon: svarogIcon,
    prayers: [
      { id: "svarog-kiln", name: "Горн", effect: "70% маг. урона и горение на 2 раунда", cost: "10 Духа", cooldown: "кд 3" },
      { id: "svarog-temper", name: "Закалка", effect: "+6 брони на 3 раунда", cost: "10 Духа", cooldown: "кд 4" },
    ],
  },
  {
    id: "stribog",
    name: "Стрибог",
    nameTo: "Стрибога",
    gender: "m",
    domain: "ветер и скорость",
    passive: "+10 приоритета",
    portrait: stribogPortrait,
    icon: stribogIcon,
    prayers: [
      { id: "stribog-gust", name: "Порыв", effect: "+15 приоритета и +20% уклонения, 2 раунда", cost: "10 Духа", cooldown: "кд 3" },
      { id: "stribog-whirl", name: "Смерч", effect: "два удара по 55% маг. урона", cost: "10 Духа", cooldown: "кд 3" },
    ],
  },
];

const BY_ID = new Map(GODS.map((god) => [god.id, god]));

export function godById(id: GodId): God {
  const god = BY_ID.get(id);
  if (!god) throw new Error(`unknown god ${id}`);
  return god;
}

export function prayerById(id: string): Prayer & { godId: GodId } {
  for (const god of GODS) {
    const prayer = god.prayers.find((item) => item.id === id);
    if (prayer) return { ...prayer, godId: god.id };
  }
  throw new Error(`unknown prayer ${id}`);
}

export function prayerOwner(id: string): GodId {
  return prayerById(id).godId;
}
