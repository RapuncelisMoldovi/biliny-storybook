/** Shared fixture data. Copied from the game design docs; the client never computes these. */
import type { SkillButtonProps } from "../components/skill-button/skill-button";

export const hero = {
  name: "Ведагор",
  cls: "Ратник",
  level: 5,
  hp: { value: 170, max: 170 },
  sp: { value: 25, max: 25 },
  gold: 2,
  silver: 50,
  forces: { value: 14, max: 20 },
  damage: 14,
  armor: "7 (26%)",
  crit: "7.5%",
  dodge: "3%",
} as const;

/** The same hero mid-fight: the map is out of combat, the fight is not. */
export const heroCombat = {
  hp: { value: 149, max: 170 },
  sp: { value: 23, max: 25 },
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

export const combatSkills: SkillButtonProps[] = [
  {
    id: "attack",
    name: "Атака",
    description: "Обычный удар оружием. Не тратит дух.",
    tone: "attack",
    glyph: "⚔",
    group: "attack",
  },
  {
    id: "lunge",
    name: "Выпад",
    description: "Колющий удар с шагом вперёд: пробивает часть брони.",
    tone: "skill",
    cost: "8",
    meta: "8 духа · кд 2",
    glyph: "➜",
    group: "attack",
  },
  {
    id: "stance",
    name: "Стойка",
    description: "Глухая защита до конца раунда: входящий урон ниже.",
    tone: "skill",
    cost: "кд 2",
    meta: "6 духа · кд 3",
    glyph: "◆",
    group: "attack",
    disabled: true,
  },
  {
    id: "call",
    name: "Клич",
    description: "Поднимает боевой дух и усиливает следующий удар.",
    tone: "skill",
    cost: "10",
    meta: "10 духа · кд 4",
    glyph: "✹",
    group: "attack",
  },
  {
    id: "slash",
    name: "Рассеч.",
    description: "Широкий удар, оставляет кровоточащую рану.",
    tone: "skill",
    cost: "9",
    meta: "9 духа · кд 2",
    glyph: "❖",
    group: "attack",
  },
  {
    id: "crush",
    name: "Сокруш.",
    description: "Обрушивает оружие на врага и оглушает его.",
    tone: "ultimate",
    cost: "20",
    meta: "20 духа · кд 6",
    glyph: "⚡",
    group: "attack",
  },
  {
    id: "prayer1",
    name: "Пряжа",
    description: "Молитва Мокоши: путает удар врага.",
    tone: "prayer",
    cost: "10",
    meta: "10 духа · кд 3",
    glyph: "☾",
    group: "prayer",
  },
  {
    id: "prayer2",
    name: "Сглаз",
    description: "Молитва: ослабляет врага до конца боя.",
    tone: "prayer",
    cost: "8",
    meta: "8 духа · кд 3",
    glyph: "✦",
    group: "prayer",
  },
  {
    id: "guard",
    name: "Защита",
    description: "Прикрывается щитом и принимает удар на себя.",
    tone: "guard",
    glyph: "✚",
    group: "utility",
  },
  {
    id: "item",
    name: "Зелье",
    description: "Склянка с кровью: возвращает здоровье.",
    tone: "item",
    cost: "1",
    meta: "1 заряд",
    glyph: "◍",
    group: "utility",
  },
  {
    id: "flee",
    name: "Отход",
    description: "Уйти из боя. Это отступление, а не победа.",
    tone: "flee",
    glyph: "↩",
    group: "flee",
  },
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
