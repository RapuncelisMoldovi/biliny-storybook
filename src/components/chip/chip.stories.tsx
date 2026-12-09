import type { Meta, StoryObj } from "@storybook/react-vite";
import { Chip } from "./chip";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Status and filter pill. The dot is a second signal: colour alone never carries meaning, " +
          "so a greyscale screenshot still shows that a status is present.",
      },
    },
  },
  args: { children: "Яд · 3", tone: "green", dot: true },
  argTypes: {
    tone: { control: "select", options: ["neutral", "green", "blue", "blood", "gold"] },
    dot: { control: "boolean" },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Status: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="sb-row">
      <Chip dot>Нейтральный</Chip>
      <Chip tone="green" dot>Яд · 3</Chip>
      <Chip tone="blue" dot>Стойка · 2</Chip>
      <Chip tone="blood" dot>Кровотечение · 1</Chip>
      <Chip tone="gold" dot>Благословение</Chip>
    </div>
  ),
};

export const WithoutDot: Story = {
  args: { children: "Добротная", dot: false, tone: "neutral" },
};
