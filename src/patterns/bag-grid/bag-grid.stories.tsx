import type { Meta, StoryObj } from "@storybook/react-vite";
import { bagItems } from "../../fixtures";
import { BagGrid } from "./bag-grid";

const meta = {
  title: "Patterns/Bag grid",
  component: BagGrid,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The 42-cell bag with its category filters. A filter hides cells rather than reordering them; the count tells " +
          "the player whether a filter is worth pressing.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 720 }}>
        <Story />
      </div>
    ),
  ],
  args: { items: bagItems, filter: "all" },
} satisfies Meta<typeof BagGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const Filtered: Story = { args: { filter: "weapon" } };

export const Empty: Story = { args: { items: [] } };

/** One sacred relic among ordinary loot: the frame glows, the cell stays 44 px. */
export const Divine: Story = {
  args: {
    items: [
      { name: "Меч железный", glyph: "⚔", rarity: "common", category: "weapon" },
      { name: "Оберег Сварога", glyph: "☀", rarity: "divine", category: "misc" },
    ],
  },
};
