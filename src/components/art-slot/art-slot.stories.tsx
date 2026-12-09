import type { Meta, StoryObj } from "@storybook/react-vite";
import { HERO_ART } from "../../assets/hero";
import { ArtSlot } from "./art-slot";

const meta = {
  title: "Components/Art slot",
  component: ArtSlot,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Every illustration lands in a named slot with a fixed size and a safe zone. With `src` the slot shows the real " +
          "illustration; without it the placeholder prints the id and the size so a missing asset is obvious in review.",
      },
    },
  },
  args: { id: "class_ratnik", width: 264, height: 392, label: "Портрет героя", src: HERO_ART.full },
} satisfies Meta<typeof ArtSlot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Portrait: Story = {};

export const Placeholder: Story = {
  args: { id: "class_ratnik", width: 264, height: 392, label: undefined, src: undefined },
};

export const Sizes: Story = {
  render: () => (
    <div className="sb-row">
      <ArtSlot id="portrait_ratnik" width={104} height={104} src={HERO_ART.portrait} label="Портрет героя" />
      <ArtSlot id="enemy_upyr" width={360} height={300} className="art-slot--enemy" />
      <ArtSlot id="loc_ves" width={320} height={180} />
    </div>
  ),
};

export const Outlined: Story = {
  render: () => (
    <div className="sb-root" data-slots="on" style={{ padding: 16 }}>
      <ArtSlot id="class_ratnik" width={264} height={392} src={HERO_ART.full} />
    </div>
  ),
};
