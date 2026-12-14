import type { Meta, StoryObj } from "@storybook/react-vite";
import { ResultsSummary } from "./results-summary";

const meta = {
  title: "Patterns/Results summary",
  component: ResultsSummary,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The expedition result for all four server outcomes (`complete`, `loss`, `fled`, `cap`): experience, silver, " +
          "loot ready to equip from the bag, and return to the map. A level-up names the new points, unlocked skills " +
          "and rank-ups.",
      },
    },
  },
  args: {
    outcome: "win",
    subtitle: "Все три схватки выиграны. Начислен полный бонус локации.",
    rows: [
      { label: "Опыт", value: "+120" },
      { label: "Сребреники", value: "+95" },
      { label: "Убито", value: "3 / 3" },
    ],
    lootCards: [
      { id: "axe", name: "Топор тяжёлый", meta: "Оружие · +15% к урону", equipped: false },
      { id: "belt", name: "Пояс верёвочный", meta: "Пояс · 1 броня", equipped: true },
    ],
  },
} satisfies Meta<typeof ResultsSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Win: Story = {};

export const LevelUp: Story = {
  args: { levelUp: { level: 2, points: 2, unlockedSkills: ["Рассечение"] } },
};

export const RankUp: Story = {
  name: "Level up — rank rises",
  args: {
    levelUp: {
      level: 5,
      points: 2,
      rankedSkills: [
        { name: "Выпад", rank: 2 },
        { name: "Рассечение", rank: 2 },
        { name: "Стойка", rank: 2 },
      ],
    },
  },
};

export const Loss: Story = {
  args: {
    outcome: "loss",
    subtitle: "Вылазка прервана; 10% добытого опыта и уже снятое сребро сохранились.",
    rows: [
      { label: "Опыт", value: "+30" },
      { label: "Сребреники", value: "+25" },
      { label: "Убито", value: "1 / 3" },
    ],
    lootCards: [],
    loot: [],
  },
};

export const Fled: Story = {
  args: {
    outcome: "fled",
    subtitle: "Ты ушёл живым до конца цепочки: награда за пройденных врагов осталась при тебе.",
    rows: [
      { label: "Опыт", value: "+45" },
      { label: "Сребреники", value: "+25" },
      { label: "Убито", value: "2 / 3" },
    ],
    lootCards: [{ id: "dagger", name: "Нож костяной", meta: "Оружие · +5% к урону", equipped: false }],
  },
};

export const RoundCap: Story = {
  args: {
    outcome: "cap",
    subtitle: "Ничья по лимиту 25 раундов: силы не вернулись, награда начислена только за прошлые бои.",
    rows: [
      { label: "Опыт", value: "+25" },
      { label: "Сребреники", value: "+15" },
      { label: "Убито", value: "1 / 3" },
    ],
    lootCards: [],
  },
};
