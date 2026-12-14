import type { Meta, StoryObj } from "@storybook/react-vite";
import { hero, prayers, statuses } from "../../fixtures";
import { HeroRail } from "./hero-rail";

const meta = {
  title: "Patterns/Hero rail",
  component: HeroRail,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The 320 px rail used by travel and combat: portrait slot, name, health and spirit, statuses, prayer buttons. " +
          "It reports values; it never regenerates, ticks or applies anything.",
      },
    },
  },
  args: { ...hero, statuses, prayers, footnotes: ["Покровители: Мокошь · Велес", "Ранги: Выпад 2 · Рассечение 2 · Стойка 2"] },
} satisfies Meta<typeof HeroRail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Combat: Story = {};

export const Travel: Story = {
  args: { statuses: [], prayers: [], footnotes: ["Урон 15 · Броня 0 (0%)", "Крит 10% · Магрезист 10%"] },
};
