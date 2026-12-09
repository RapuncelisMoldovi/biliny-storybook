import type { Meta, StoryObj } from "@storybook/react-vite";
import { RARITIES, RarityFrame, type Rarity } from "./rarity";

const meta = {
  title: "Components/Rarity frame",
  component: RarityFrame,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Rarity is the colour of the item frame: bronze, green, blue, purple, orange, gold. There is no badge, " +
          "diamond or dot inside the frame — the border does the whole job. The tier name stays in the slot's " +
          "accessible name and in the item tooltip. The divine frame carries a slow travelling light, three motes " +
          "of dust and one small star; all three stop under reduced motion.",
      },
    },
  },
  args: { rarity: "rare", size: 56, radius: 8 },
  argTypes: {
    rarity: { control: "select", options: Object.keys(RARITIES) },
    size: { control: { type: "range", min: 24, max: 96, step: 4 } },
    radius: { control: { type: "range", min: 0, max: 12, step: 2 } },
  },
} satisfies Meta<typeof RarityFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rare: Story = {};

/** The sacred frame: a 9 s turn of light, dust rising, one star. Watch for a full cycle. */
export const Divine: Story = {
  args: { rarity: "divine", size: 56 },
};

/** At bag size the same effect must stay readable and not turn into a lamp. */
export const DivineAtBagSize: Story = {
  name: "Divine · bag size",
  args: { rarity: "divine", size: 44, radius: 6 },
};

export const AllTiers: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <div className="sb-row" key={rarity} style={{ gap: 16 }}>
          <RarityFrame rarity={rarity} size={56} />
          <span style={{ width: 120 }}>{RARITIES[rarity].name}</span>
          <span className="muted num" style={{ width: 64 }}>
            {RARITIES[rarity].multiplier}
          </span>
          <span className="dim" style={{ fontSize: 12 }}>
            {rarity}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const BagSized: Story = {
  render: () => (
    <div className="sb-row" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <RarityFrame key={rarity} rarity={rarity} size={44} radius={6} />
      ))}
    </div>
  ),
};
