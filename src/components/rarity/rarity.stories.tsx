import type { Meta, StoryObj } from "@storybook/react-vite";
import { RARITIES, RarityBadge, type Rarity } from "./rarity";

const meta = {
  title: "Components/Rarity badge",
  component: RarityBadge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Six tiers. The shape changes with the tier, so the badge still reads in greyscale: outline square, filled square, " +
          "diamond, ringed diamond, glowing diamond, diamond with an inner dot. Multipliers are data, not styling.",
      },
    },
  },
  args: { rarity: "rare", withLabel: true, size: "md" },
  argTypes: {
    rarity: { control: "select", options: Object.keys(RARITIES) },
    withLabel: { control: "boolean" },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
} satisfies Meta<typeof RarityBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rare: Story = {};

export const AllTiers: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <div className="sb-row" key={rarity} style={{ gap: 12 }}>
          <RarityBadge rarity={rarity} size="md" />
          <span style={{ width: 120 }}>{RARITIES[rarity].name}</span>
          <span className="muted num">{RARITIES[rarity].multiplier}</span>
        </div>
      ))}
    </div>
  ),
};

export const SmallMarkers: Story = {
  render: () => (
    <div className="sb-row" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <RarityBadge key={rarity} rarity={rarity} size="sm" />
      ))}
    </div>
  ),
};
