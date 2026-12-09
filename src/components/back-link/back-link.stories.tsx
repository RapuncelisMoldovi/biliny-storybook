import type { Meta, StoryObj } from "@storybook/react-vite";
import { BackLink } from "./back-link";

const meta = {
  title: "Components/Back link",
  component: BackLink,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The only way back. A real anchor at the leading edge of the top bar, 36×36, one level per press. " +
          "A root screen has no back; combat relabels it as a retreat, because leaving the fight is an action.",
      },
    },
  },
  args: { href: "#travel", label: "Вернуться на карту", title: "Вернуться на карту" },
} satisfies Meta<typeof BackLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Retreat: Story = {
  args: { label: "Покинуть бой и вернуться на карту", title: "Уйти из боя — это отход", retreat: true },
};

export const WithBreadcrumb: Story = {
  render: (args) => (
    <div className="sb-row">
      <BackLink {...args} />
      <span className="cap">Острог</span>
      <span className="dim">·</span>
      <span>лист героя</span>
    </div>
  ),
};
