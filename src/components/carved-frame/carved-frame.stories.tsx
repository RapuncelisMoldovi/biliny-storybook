import type { Meta, StoryObj } from "@storybook/react-vite";
import { CarvedFrame } from "./carved-frame";

const meta = {
  title: "Components/Carved frame",
  component: CarvedFrame,
  tags: ["autodocs"],
  args: { label: "Рамка", children: "Свободная карта Заречья" },
} satisfies Meta<typeof CarvedFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ width: 480 }}>
      <CarvedFrame {...args} />
    </div>
  ),
};
