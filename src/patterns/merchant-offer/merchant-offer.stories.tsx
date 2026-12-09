import type { Meta, StoryObj } from "@storybook/react-vite";
import { MerchantOffer } from "./merchant-offer";

const meta = {
  title: "Patterns/Merchant offer",
  component: MerchantOffer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A single offer row. When silver is short the button stays visible and says so, instead of disappearing.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 560 }}>
        <Story />
      </div>
    ),
  ],
  args: { name: "Топор тяжёлый", rarity: "solid", meta: "Оружие · ур. 3 · +15%", price: 200 },
} satisfies Meta<typeof MerchantOffer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Affordable: Story = {};

export const TooExpensive: Story = { args: { affordable: false } };
