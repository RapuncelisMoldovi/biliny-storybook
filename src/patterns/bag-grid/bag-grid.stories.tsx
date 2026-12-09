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
          "the player whether a filter is worth pressing. The hero sheet passes the recommended item's name and the grid " +
          "puts the gold ring on that cell without opening a card.",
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

/** After a weapon slot click the divine sword is highlighted, not opened. */
export const Recommended: Story = { args: { recommendedName: "Меч зари" } };

/** One sacred relic among ordinary loot: the frame glows, the cell stays 44 px. */
export const Divine: Story = {
  args: {
    items: [
      { name: "Меч железный", art: "weapon", rarity: "common", category: "weapon" },
      { name: "Оберег Сварога", art: "amulet", rarity: "divine", category: "jewel" },
    ],
  },
};
