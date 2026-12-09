/** Shared fixture data. Copied from the game design docs; the client never computes these. */

export const hero = {
  name: "Ведагор",
  cls: "Ратник",
  level: 5,
  hp: { value: 96, max: 130 },
  sp: { value: 22, max: 30 },
  gold: 2,
  silver: 50,
  forces: { value: 14, max: 20 },
  damage: 14,
  armor: "7 (26%)",
  crit: "7.5%",
  dodge: "3%",
} as const;

export const enemy = {
  name: "Упырь",
  level: 2,
  kind: "нежить",
  hp: { value: 38, max: 80 },
  round: 4,
  rounds: 7,
  habits: ["Укус", "Укус", "Вцепиться"],
  current: 2,
} as const;

export const statuses = [
  { label: "Яд · 3", tone: "green" as const },
  { label: "Стойка · 2", tone: "blue" as const },
  { label: "Кровотечение · 1", tone: "blood" as const },
];

export const prayers = [
  { name: "Пряжа", cost: 10, cooldown: 3 },
  { name: "Сглаз", cost: 8, cooldown: 3 },
];

export const logLines = [
  { round: 1, tone: "neutral" as const, text: "Упырь укусил — 6. У тебя 104." },
  { round: 2, tone: "neutral" as const, text: "Ты бьёшь Выпадом — 18. Упырь 62." },
  { round: 3, tone: "bad" as const, text: "Упырь вцепился — кровотечение." },
  { round: 4, tone: "neutral" as const, text: "Ты бьёшь Выпадом — 24. Упырь 38." },
];

export const combatActions = [
  { id: "attack", label: "Атака", cost: "0" },
  { id: "lunge", label: "Выпад", cost: "8" },
  { id: "stance", label: "Стойка", cost: "кд 2", disabled: true },
  { id: "call", label: "Клич", cost: "10" },
  { id: "slash", label: "Рассеч.", cost: "9" },
  { id: "crush", label: "Сокруш.", cost: "20", variant: "gold" as const },
  { id: "prayer1", label: "Пряжа", cost: "10", variant: "blue" as const },
  { id: "prayer2", label: "Сглаз", cost: "8", variant: "blue" as const },
  { id: "guard", label: "Защита", cost: "0" },
  { id: "item", label: "Зелье", cost: "1" },
  { id: "flee", label: "Отход", cost: "—", variant: "ghost" as const },
];

export const stats = [
  { name: "Сила", description: "+2% к урону оружием", profile: "Ратник", value: 8 },
  { name: "Ловкость", description: "+1% к уклонению и криту", profile: "Стрелец", value: 5 },
  { name: "Ум", description: "+1 к силе молитв", profile: "Волхв", value: 5 },
  { name: "Воля", description: "+1 к запасу духа", profile: "Пластун", value: 5 },
  { name: "Живучесть", description: "+3 к здоровью", profile: "Ратник", value: 8 },
];

export const derived = [
  { name: "Урон", value: "14" },
  { name: "Броня", value: "7 · снижение 26%" },
  { name: "Крит", value: "7.5%" },
  { name: "Уклонение", value: "3%" },
];

export const bagItems = [
  { name: "Меч железный", glyph: "⚔", rarity: "common" as const, category: "weapon" as const },
  { name: "Топор тяжёлый", glyph: "🪓", rarity: "solid" as const, category: "weapon" as const },
  { name: "Кольчуга", glyph: "▣", rarity: "solid" as const, category: "armor" as const },
  { name: "Зелье крови", glyph: "♥", rarity: "common" as const, category: "potion" as const },
  { name: "Клинок Перуна", glyph: "⚡", rarity: "legendary" as const, category: "weapon" as const },
];

export const tasks = [
  { title: "Упыри у веси", done: 2, total: 3 },
  { title: "Дойти до мельницы", done: 0, total: 1 },
  { title: "Травы для знахарки", done: 4, total: 6 },
];
