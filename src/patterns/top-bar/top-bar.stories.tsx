import type { Meta, StoryObj } from "@storybook/react-vite";
import { hero } from "../../fixtures";
import { TopBar } from "./top-bar";

const meta = {
  title: "Patterns/Top bar",
  component: TopBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Region, place, then the three resources. Back appears only on a pushed screen, never on the map root.",
      },
    },
  },
  args: {
    region: "ЗАРЕЧЬЕ",
    place: "у Острога",
    forces: hero.forces,
    gold: hero.gold,
    silver: hero.silver,
    level: hero.level,
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", minWidth: 960 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Travel: Story = {};

export const PushedScreen: Story = {
  args: { back: { href: "#map", label: "Вернуться на карту" } },
};

export const Combat: Story = {
  args: { place: "Заброшенная весь", back: { href: "#map", label: "Покинуть бой и вернуться на карту", retreat: true } },
};
