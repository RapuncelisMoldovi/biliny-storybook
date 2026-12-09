import type { Meta, StoryObj } from "@storybook/react-vite";
import { ResultsScreen } from "./results-screen";

const meta = {
  title: "Screens/Итоги",
  component: ResultsScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    screen: true,
    docs: { description: { component: "Expedition results. A loss still pays something and still explains itself; the level-up line appears only when it happened." } },
  },
  args: { outcome: "win", levelUp: false },
} satisfies Meta<typeof ResultsScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Win: Story = {};

export const LevelUp: Story = { args: { levelUp: true } };

export const Loss: Story = { args: { outcome: "loss" } };
