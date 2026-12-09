import type { Meta, StoryObj } from "@storybook/react-vite";
import { ResultsSummary } from "./results-summary";

const meta = {
  title: "Patterns/Results summary",
  component: ResultsSummary,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "The expedition result: experience, silver, loot and one exit. Losses explain themselves; nothing is hidden.",
      },
    },
  },
  args: {
    outcome: "win",
    rows: [
      { label: "Опыт", value: "+120" },
      { label: "Сребреники", value: "+80" },
      { label: "Убито", value: "3" },
    ],
    loot: ["Меч железный", "Зелье крови · 2"],
  },
} satisfies Meta<typeof ResultsSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Win: Story = {};

export const LevelUp: Story = { args: { levelUp: true } };

export const Loss: Story = { args: { outcome: "loss", rows: [{ label: "Опыт", value: "+30" }, { label: "Сребреники", value: "0" }], loot: [] } };
