import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArtSlot } from "./art-slot";

const meta = {
  title: "Components/Art slot",
  component: ArtSlot,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Every illustration lands in a named slot with a fixed size and a safe zone. Placeholders show the id and the size " +
          "so a missing asset is obvious in review; the toolbar switch outlines all slots at once.",
      },
    },
  },
  args: { id: "class_ratnik", width: 232, height: 300, label: "Портрет героя" },
} satisfies Meta<typeof ArtSlot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Portrait: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="sb-row">
      <ArtSlot id="class_ratnik" width={104} height={150} />
      <ArtSlot id="enemy_upyr" width={360} height={300} className="art-slot--enemy" />
      <ArtSlot id="loc_ves" width={320} height={180} />
    </div>
  ),
};

export const Outlined: Story = {
  render: () => (
    <div className="sb-root" data-slots="on" style={{ padding: 16 }}>
      <ArtSlot id="class_ratnik" width={232} height={300} />
    </div>
  ),
};
