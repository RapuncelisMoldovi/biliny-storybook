import type { Meta, StoryObj } from "@storybook/react-vite";
import { MerchantOffer } from "./merchant-offer";

const meta = {
  title: "Patterns/Merchant offer",
  component: MerchantOffer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A single offer row for Микула's shop: buying from stock or selling loot from the bag for 40% of price. Unavailable actions stay visible and name the reason.",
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

export const BagFull: Story = { args: { bagFull: true } };

export const SellFromBag: Story = {
  args: {
    mode: "sell",
    price: 80,
    meta: "Оружие · скупка 40% от 200 ср",
  },
};
