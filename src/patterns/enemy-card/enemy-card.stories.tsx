import type { Meta, StoryObj } from "@storybook/react-vite";
import { enemy } from "../../fixtures";
import { EnemyCard } from "./enemy-card";

const meta = {
  title: "Patterns/Enemy card",
  component: EnemyCard,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Who you are fighting, how much is left, which round it is and what the habit cycle says comes next. " +
          "The current habit is marked with a triangle as well as colour.",
      },
    },
  },
  args: {
    ...enemy,
    habits: [...enemy.habits],
    notes: ["Вцепиться наносит кровотечение.", "Ниже 30% здоровья упырь один раз отходит: +50% уклонения на раунд."],
  },
} satisfies Meta<typeof EnemyCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Enraged: Story = {
  args: { hp: { value: 12, max: 80 }, current: 0, notes: ["Упырь при смерти: следующий удар может стать последним."] },
};
