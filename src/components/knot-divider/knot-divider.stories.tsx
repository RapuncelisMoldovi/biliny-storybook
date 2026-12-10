import type { Meta, StoryObj } from "@storybook/react-vite";
import { KnotDivider } from "./knot-divider";

const meta = {
  title: "Components/Knot divider",
  component: KnotDivider,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "The forged edition's section rule: a gold line that fades at both ends and a diamond at the centre. Spacing is 8 px.",
      },
    },
  },
} satisfies Meta<typeof KnotDivider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <KnotDivider />
    </div>
  ),
};
