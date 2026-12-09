import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stepper } from "./stepper";

const meta = {
  title: "Components/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A 28 px square that spends or refunds one point. The label names the stat, not the glyph.",
      },
    },
  },
  args: { sign: "+", label: "Добавить Силу" },
  argTypes: { sign: { control: "inline-radio", options: ["+", "−"] } },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Add: Story = {};

export const Remove: Story = { args: { sign: "−", label: "Убрать Силу" } };

export const AtLimit: Story = { args: { disabled: true, label: "Добавить Силу — достигнут предел" } };

export const Pair: Story = {
  render: () => (
    <div className="sb-row" style={{ gap: 8 }}>
      <Stepper sign="−" label="Убрать Силу" />
      <Stepper sign="+" label="Добавить Силу" />
      <Stepper sign="+" label="Добавить Силу — достигнут предел" disabled />
    </div>
  ),
};
