import type { Meta, StoryObj } from "@storybook/react-vite";
import { RARITIES, RarityBadge, type Rarity } from "../components/rarity/rarity";

const meta = {
  title: "Foundations/Rarity",
  parameters: {
    docs: {
      description: {
        component:
          "Six tiers, each with a colour, a shape and a multiplier. The shape is the accessible signal: a greyscale screenshot " +
          "must still show which tier a slot is. The multiplier is data, used by the server.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tiers: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <div key={rarity} className="sb-row" style={{ gap: 16 }}>
          <RarityBadge rarity={rarity} size="md" />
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

export const Greyscale: Story = {
  render: () => (
    <div style={{ filter: "grayscale(1)" }}>
      <div className="sb-row" style={{ gap: 24 }}>
        {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
          <div key={rarity} className="sb-col" style={{ alignItems: "center", gap: 4 }}>
            <RarityBadge rarity={rarity} size="md" />
            <span style={{ fontSize: 12 }}>{RARITIES[rarity].name}</span>
          </div>
        ))}
      </div>
    </div>
  ),
};
