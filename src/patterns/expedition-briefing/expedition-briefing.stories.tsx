import type { Meta, StoryObj } from "@storybook/react-vite";
import vesImg from "../../assets/locations/ves.png";
import kurganImg from "../../assets/locations/kurgan.png";
import { ExpeditionBriefing } from "./expedition-briefing";

const VES_FIGHTS = [
  {
    id: "upyr",
    name: "Упырь",
    role: "обычный" as const,
    hp: 120,
    damage: 6.7,
    damageType: "физический",
    habits: ["Укус", "Укус", "Вцепиться (кровь)"],
  },
  {
    id: "pes",
    name: "Голодный пёс",
    role: "обычный" as const,
    hp: 101,
    damage: 5.8,
    damageType: "физический",
    habits: ["Укус", "Рывок (220%, быстр.)", "Укус"],
  },
  {
    id: "vedma",
    name: "Ведьма-знахарка",
    role: "элита" as const,
    hp: 136,
    damage: 13.8,
    damageType: "магия",
    habits: ["Порча", "Отвар (+15% ХП)", "Огонь (160%)"],
  },
];

const meta = {
  title: "Patterns/Expedition briefing",
  component: ExpeditionBriefing,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Expedition briefing from `prototype/screens/expedition.html`: shows the three enemies in order, open habit sequences, entry cost in Силы, completion bonus, and confirmation gate.",
      },
    },
  },
  args: {
    locationName: "Заброшенная весь",
    levelBand: "Локация · ур. 1–3",
    description: "Три боя подряд без выхода. После 1-го и 2-го боя — привал (+15% ХП и +10 Духа).",
    art: vesImg,
    fights: VES_FIGHTS,
    entryCost: 5,
    forces: { value: 14, max: 20 },
    bonusLabel: "+30 XP · +40 ср",
    potionsCount: 3,
  },
} satisfies Meta<typeof ExpeditionBriefing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ready: Story = {};

export const LowForces: Story = {
  args: { forces: { value: 3, max: 20 } },
};

export const BossLocation: Story = {
  args: {
    locationName: "Княжий курган",
    levelBand: "Локация · ур. 7–10",
    description: "Последняя вылазка Заречья: древняя дружина и Князь Нави у погребального костра.",
    art: kurganImg,
    bonusLabel: "+90 XP · +120 ср",
    fights: [
      {
        id: "vityaz",
        name: "Костяной витязь",
        role: "обычный",
        hp: 136,
        damage: 14.4,
        damageType: "физический",
        habits: ["Тяжёлый удар (150%)", "Стойка (−50% физ.)"],
      },
      {
        id: "navya",
        name: "Навья",
        role: "обычный",
        hp: 153,
        damage: 21.2,
        damageType: "магия",
        habits: ["Порча", "Взмах (160%)", "Растворение"],
      },
      {
        id: "knyaz",
        name: "Князь Нави",
        role: "босс",
        hp: 327,
        damage: 11.9,
        damageType: "магия",
        habits: ["Рёв (Страх)", "Удар тьмы (180%)", "Вихрь (2×90%)"],
      },
    ],
  },
};
