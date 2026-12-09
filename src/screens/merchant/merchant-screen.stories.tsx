import type { Meta, StoryObj } from "@storybook/react-vite";
import { MerchantScreen } from "./merchant-screen";

const meta = {
  title: "Screens/Торговец",
  component: MerchantScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    screen: true,
    docs: { description: { component: "Merchant stock. An unaffordable row keeps the button and labels it, so the player knows what is missing." } },
  },
  args: {},
} satisfies Meta<typeof MerchantScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};
