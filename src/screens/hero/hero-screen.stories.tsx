import type { Meta, StoryObj } from "@storybook/react-vite";
import { HeroScreen } from "./hero-screen";

const meta = {
  title: "Screens/Герой",
  component: HeroScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    screen: true,
    docs: {
      description: {
        component:
          "The character sheet: ten slots, a 42-cell bag, five stats with their effects, derived values and the item " +
          "card. The bag filter hides cells rather than reordering them.",
      },
    },
  },
  args: { state: "full", tooltip: false, filter: "all" },
} satisfies Meta<typeof HeroScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const WithItemCard: Story = { args: { tooltip: true } };

export const FilteredBag: Story = { args: { filter: "weapon" } };
