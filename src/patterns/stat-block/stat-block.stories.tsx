import type { Meta, StoryObj } from "@storybook/react-vite";
import { derived, stats } from "../../fixtures";
import { StatBlock } from "./stat-block";

const meta = {
  title: "Patterns/Stat block",
  component: StatBlock,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The five stats, the derived values and the respec control. Points are spent as intents; the block never " +
          "recomputes damage or health itself.",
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
  args: { stats, derived },
} satisfies Meta<typeof StatBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithFreePoints: Story = { args: { freePoints: 4 } };
