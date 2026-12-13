import type { Meta, StoryObj } from "@storybook/react-vite";
import { logLines } from "../../fixtures";
import { CombatLog } from "./combat-log";

const meta = {
  title: "Patterns/Combat log",
  component: CombatLog,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The honest-numbers rail: three rounds, then a hint that teaches the pattern. It is a live region, so a " +
          "screen reader hears each new line once.",
      },
    },
  },
  args: {
    lines: logLines,
    advice: "Упырь готовит «Укус». Выбери «Выпад» для пробития брони, «Пряжу» Мокоши или «Зелье».",
  },
} satisfies Meta<typeof CombatLog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = { args: { lines: [] } };
