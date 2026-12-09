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
  {
    name: "Сила",
    description: "+5% к урону за очко",
    profile: "Ратник",
    profilePrefix: true,
    value: 10,
    icon: "str" as const,
    allocated: "+2",
  },
  {
    name: "Ловкость",
    description: "крит и уклонение",
    profile: "Стрелец, Пластун",
    profilePrefix: false,
    value: 5,
    icon: "agi" as const,
  },
  {
    name: "Разум",
    description: "Дух и урон магии",
    profile: "Волхв",
    profilePrefix: false,
    value: 5,
    icon: "mind" as const,
  },
  {
    name: "Воля",
    description: "магрезист, дебаффы",
    profile: "любому классу",
    profilePrefix: false,
    value: 5,
    icon: "will" as const,
  },
  {
    name: "Живучесть",
    description: "+10 здоровья за очко",
    profile: "любому классу",
    profilePrefix: false,
    value: 10,
    icon: "vit" as const,
    allocated: "+2",
  },
];

export const derived = [
  { name: "Здоровье", value: "170" },
  { name: "Дух", value: "25" },
  { name: "Урон", value: "14" },
  { name: "Броня", value: "0 · снижение 0%" },
  { name: "Крит", value: "7.5%" },
  { name: "Уклонение", value: "3%" },
];

export const bagItems = [
  { name: "Меч железный", art: "weapon" as const, rarity: "common" as const, category: "weapon" as const },
  { name: "Топор тяжёлый", art: "weapon" as const, rarity: "solid" as const, category: "weapon" as const },
  { name: "Кинжал", art: "weapon" as const, rarity: "common" as const, category: "weapon" as const },
  { name: "Рубаха льняная", art: "chest" as const, rarity: "common" as const, category: "armor" as const },
  { name: "Стёганый доспех", art: "chest" as const, rarity: "solid" as const, category: "armor" as const },
  { name: "Шлем", art: "helm" as const, rarity: "common" as const, category: "armor" as const },
  { name: "Ноговицы", art: "legs" as const, rarity: "common" as const, category: "armor" as const },
  { name: "Рукавицы", art: "gloves" as const, rarity: "common" as const, category: "armor" as const },
  { name: "Сапоги", art: "boots" as const, rarity: "common" as const, category: "armor" as const },
  { name: "Пояс", art: "belt" as const, rarity: "common" as const, category: "armor" as const },
  { name: "Кольцо", art: "ring" as const, rarity: "common" as const, category: "jewel" as const },
  { name: "Оберег", art: "amulet" as const, rarity: "common" as const, category: "jewel" as const },
  { name: "Зелье здоровья", glyph: "◍", rarity: "common" as const, category: "use" as const },
  { name: "Настой духа", glyph: "✦", rarity: "common" as const, category: "use" as const },
  { name: "Кольчужные поножи", art: "legs" as const, rarity: "rare" as const, category: "armor" as const },
  { name: "Шелом кованый", art: "helm" as const, rarity: "epic" as const, category: "armor" as const },
  { name: "Оберег-клык", art: "charm" as const, rarity: "legendary" as const, category: "jewel" as const },
  { name: "Меч зари", art: "weapon" as const, rarity: "divine" as const, category: "weapon" as const },
];

export const tasks = [
  { title: "Упыри у веси", done: 2, total: 3 },
  { title: "Дойти до мельницы", done: 0, total: 1 },
  { title: "Травы для знахарки", done: 4, total: 6 },
];
