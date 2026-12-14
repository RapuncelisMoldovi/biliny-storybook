/** Shared fixture data. Copied from the game design docs; the client never computes these. */
import type { SkillButtonProps } from "../components/skill-button/skill-button";
import type { MapPlace } from "../patterns/map-list/map-list";

export const hero = {
  name: "Ведагор",
  cls: "Ратник",
  level: 5,
  hp: { value: 140, max: 140 },
  sp: { value: 30, max: 30 },
  gold: 2,
  silver: 50,
  forces: { value: 14, max: 20 },
  damage: 15,
  armor: "0 (0%)",
  crit: "10%",
  dodge: "3%",
} as const;


export const enemy = {
  name: "Упырь",
  level: 1,
  kind: "нежить",
  hp: { value: 27, max: 80 },
  round: 4,
  rounds: 7,
  habits: ["Укус", "Укус", "Вцепиться"],
  current: 0,
} as const;

export const statuses = [
  { label: "Яд · 3", tone: "green" as const },
  { label: "Стойка · 2", tone: "blue" as const },
  { label: "Кровотечение · 1", tone: "blood" as const },
];

export const prayers = [
  { name: "Громовой удар", cost: 10, cooldown: 3 },
  { name: "Пряжа", cost: 8, cooldown: 3 },
];

export const logLines = [
  { round: 1, tone: "neutral" as const, text: "Атака — 15. Упырь 65. Укус — 6; у тебя 134." },
  { round: 2, tone: "neutral" as const, text: "Выпад — 23. Упырь 42. Укус — 6; у тебя 128. Дух 21." },
  { round: 3, tone: "bad" as const, text: "Атака — 15. Упырь 27. Вцепиться — 6 и кровотечение на 3 раунда; у тебя 122." },
  { round: 4, tone: "neutral" as const, text: "Атака — 15. Упырь 12. Укус — 6 и кровотечение — 2; у тебя 114." },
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
    cost: "9",
    meta: "9 духа · кд 2",
    glyph: "➜",
    group: "attack",
  },
  {
    id: "stance",
    name: "Стойка",
    description: "Глухая защита: два раунда подряд входящий физический урон ниже вдвое.",
    tone: "skill",
    cost: "кд 2",
    meta: "6 духа · кд 3",
    glyph: "◆",
    group: "attack",
    disabled: true,
  },
  {
    id: "call",
    name: "Боевой клич",
    description: "Поднимает боевой дух: +40% к урону на 3 раунда.",
    tone: "skill",
    cost: "10",
    meta: "10 духа · кд 4",
    glyph: "✹",
    group: "attack",
  },
  {
    id: "slash",
    name: "Рассечение",
    description: "Широкий удар, оставляет кровоточащую рану.",
    tone: "skill",
    cost: "11",
    meta: "11 духа · кд 3",
    glyph: "❖",
    group: "attack",
  },
  {
    id: "crush",
    name: "Сокрушение",
    description: "Обрушивает оружие на врага и оглушает его.",
    tone: "ultimate",
    cost: "20",
    meta: "20 духа · раз за бой, с 3-го раунда",
    glyph: "⚡",
    group: "attack",
  },
  {
    id: "prayer1",
    name: "Пряжа",
    description: "Молитва Мокоши: лечит 25% здоровья.",
    tone: "prayer",
    cost: "8",
    meta: "8 духа · кд 3",
    glyph: "☾",
    group: "prayer",
  },
  {
    id: "prayer2",
    name: "Сглаз",
    description: "Молитва Велеса: враг получает +20% урона на 3 раунда.",
    tone: "prayer",
    cost: "8",
    meta: "8 духа · кд 3",
    glyph: "✦",
    group: "prayer",
  },
  {
    id: "guard",
    name: "Защита",
    description: "Прикрывается щитом до конца раунда: физический урон ниже вдвое, оглушение не сбивает с ног.",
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
    description: "+2% к урону за очко, Ратнику +7%",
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
    description: "магрезист и Дух",
    profile: "любому классу",
    profilePrefix: false,
    value: 5,
    icon: "will" as const,
  },
  {
    name: "Живучесть",
    description: "+7 здоровья за очко",
    profile: "любому классу",
    profilePrefix: false,
    value: 10,
    icon: "vit" as const,
    allocated: "+2",
  },
];

export const derived = [
  { name: "Здоровье", value: "140" },
  { name: "Дух", value: "30" },
  { name: "Урон", value: "15" },
  { name: "Броня", value: "0 · снижение 0%" },
  { name: "Крит", value: "10% · множитель 1,8" },
  { name: "Уклонение · магрезист", value: "3% базовых · 10%" },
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

/** The hero stands here: the origin cell of the owner's sketch, bottom-left. */
export const mapOrigin = "ostrog";

/** The twelve destinations of the Заречье hex field. Острог is the origin, bottom-left. */
export const mapDestinations = [
  { id: "ostrog", name: "Острог", col: 0, row: 5, status: "available", sub: "ты здесь", action: "Войти в Острог" },
  { id: "ves", name: "Заброшенная весь", col: 1, row: 4, status: "available", action: "К вылазке (5 Сил)" },
  { id: "bor", name: "Тихий бор", col: 3, row: 2, status: "available", action: "К вылазке (5 Сил)" },
  { id: "kurgan", name: "Курган", col: 5, row: 0, status: "locked", sub: "6-й уровень", reason: "Нужен 6-й уровень" },
  { id: "pole", name: "Поле", col: 1, row: 5, status: "later", sub: "позже", reason: "Позже" },
  { id: "logovo", name: "Логово", col: 1, row: 1, status: "later", sub: "позже", reason: "Позже" },
  { id: "travy", name: "Травы", col: 0, row: 3, status: "later", sub: "позже", reason: "Позже" },
  { id: "melnica", name: "Мельница", col: 4, row: 5, status: "later", sub: "позже", reason: "Позже" },
  { id: "brod", name: "Брод", col: 4, row: 4, status: "later", sub: "позже", reason: "Позже" },
  { id: "chasovnya", name: "Часовня", col: 4, row: 2, status: "later", sub: "позже", reason: "Позже" },
  { id: "kladbishe", name: "Кладбище", col: 5, row: 1, status: "later", sub: "позже", reason: "Позже" },
  { id: "tropa", name: "Волчья тропа", col: 4, row: 1, status: "later", sub: "позже", reason: "Позже" },
] as const satisfies readonly MapPlace[];
