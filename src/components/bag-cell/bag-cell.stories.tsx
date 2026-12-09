import type { Meta, StoryObj } from "@storybook/react-vite";
import { BagCell } from "./bag-cell";

const meta = {
  title: "Components/Bag cell",
  component: BagCell,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "44 px bag cell, 8 px gutter, 14 columns. A filled cell carries a category dot, the rarity marker and the item " +
          "name in its accessible name; an empty cell is still a focusable 44 px target.",
      },
    },
  },
  args: { label: "Меч железный", filled: true, rarity: "common", category: "weapon", glyph: "⚔" },
} satisfies Meta<typeof BagCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {};

export const Empty: Story = { args: { label: "Пустая ячейка", filled: false } };

export const Grid: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 44px)", gap: 8 }}>
      {Array.from({ length: 42 }, (_, index) => (
        <BagCell key={index} label={`Ячейка ${index + 1}`} />
      ))}
    </div>
  ),
};

export const Sparse: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 44px)", gap: 8 }}>
      {Array.from({ length: 28 }, (_, index) => (
        <BagCell key={index} label={index < 5 ? `Предмет ${index + 1}` : "Пустая ячейка"} filled={index < 5} glyph="◆" />
      ))}
    </div>
  ),
};
