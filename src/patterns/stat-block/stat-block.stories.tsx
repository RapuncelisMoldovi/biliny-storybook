import type { Meta, StoryObj } from "@storybook/react-vite";
import { derived, stats } from "../../fixtures";
import { StatBlock } from "./stat-block";

const respecReady = { costGold: 1, spentPoints: 2, canRespec: true, reason: null };

const meta = {
  title: "Patterns/Stat block",
  component: StatBlock,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The five stats, the derived values and the respec control. Points are spent as intents; the block never " +
          "recomputes damage or health itself. Respec shows its price, inline confirmation, or the server's reason " +
          "why it is unavailable.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 592 }}>
        <Story />
      </div>
    ),
  ],
  args: { stats, derived, respec: respecReady },
} satisfies Meta<typeof StatBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithFreePoints: Story = { args: { freePoints: 4 } };

export const RespecConfirmation: Story = {
  args: { respec: { ...respecReady, confirming: true } },
};

export const NothingToRespec: Story = {
  name: "Respec unavailable — nothing spent",
  args: { respec: { costGold: 1, spentPoints: 0, canRespec: false, reason: "Сбрасывать нечего: все характеристики базовые." } },
};

export const InsufficientSilver: Story = {
  name: "Respec unavailable — not enough silver",
  args: { respec: { costGold: 1, spentPoints: 2, canRespec: false, reason: "Не хватает серебра для сброса характеристик." } },
};

export const DuringFight: Story = {
  name: "Respec unavailable — during a fight",
  args: { respec: { costGold: 1, spentPoints: 2, canRespec: false, reason: "Во время боя характеристики менять нельзя." } },
};
