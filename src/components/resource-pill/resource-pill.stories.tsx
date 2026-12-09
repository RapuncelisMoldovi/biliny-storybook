import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bar } from "../bar/bar";
import { ResourcePill } from "./resource-pill";

const meta = {
  title: "Components/Resource pill",
  component: ResourcePill,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "Header readout for forces, silver and level. Values are fixture numbers — the client never recalculates them.",
      },
    },
  },
  args: { label: "Сребро", value: "2 зл 50 ср" },
} satisfies Meta<typeof ResourcePill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Silver: Story = {};

export const Forces: Story = {
  render: () => (
    <ResourcePill label="Силы" value="14/20">
      <span style={{ width: 110 }}>
        <Bar kind="forces" value={14} max={20} label="Силы 14 из 20" />
      </span>
    </ResourcePill>
  ),
};

export const Level: Story = { args: { label: "ур.", value: "5" } };
