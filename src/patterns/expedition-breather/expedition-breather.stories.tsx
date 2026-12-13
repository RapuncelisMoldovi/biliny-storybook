import type { Meta, StoryObj } from "@storybook/react-vite";
import { ExpeditionBreather } from "./expedition-breather";

const meta = {
  title: "Patterns/Expedition breather",
  component: ExpeditionBreather,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Breather card between expedition fights from `prototype/screens/expedition.html`: shows the automatic +15% HP / +10 Духа recovery, shared potion supply, next enemy preview, and abort/continue actions.",
      },
    },
  },
  args: {
    fightDone: 1,
    totalFights: 3,
    hp: { value: 112, max: 140 },
    sp: { value: 26, max: 30 },
    nextEnemyName: "Голодный пёс",
    nextEnemyMeta: "обычный · 101 ХП · урон 5,8",
    potionsLeft: 3,
  },
} satisfies Meta<typeof ExpeditionBreather>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AfterFirstFight: Story = {};

export const NoPotionsLeft: Story = {
  args: {
    fightDone: 2,
    hp: { value: 78, max: 140 },
    sp: { value: 18, max: 30 },
    nextEnemyName: "Ведьма-знахарка",
    nextEnemyMeta: "элита · 136 ХП · урон 13,8",
    potionsLeft: 0,
  },
};
