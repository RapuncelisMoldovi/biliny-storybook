import type { Meta, StoryObj } from "@storybook/react-vite";
import { ShrineScreen } from "./shrine-screen";

const meta = {
  title: "Screens/Капище",
  component: ShrineScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Капище from the prototype. Two thumbnails of the chosen patrons, one large portrait paged through the six gods, and the boon with both prayers on the right. Swapping a patron costs 1 златник and clears that god's prayers. Swapping a prayer is free. The second seat opens at level 5.",
      },
    },
  },
} satisfies Meta<typeof ShrineScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BothPatrons: Story = {};

export const SecondSeatLocked: Story = {
  args: {
    level: 4,
    patrons: ["perun", null],
    prayers: ["perun-strike", null],
  },
};

export const NoGold: Story = {
  args: { gold: 0 },
};
