import type { Meta, StoryObj } from "@storybook/react-vite";
import { MapRoute } from "./map-route";

const meta = {
  title: "Components/Map route",
  component: MapRoute,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The dashed preview the prototype draws from the centre of the hero's cell to the centre of the point being inspected. Gold when the place can be visited, muted when it is locked or later. The dash travels; reduced motion holds it still. The cells themselves are not part of this component.",
      },
    },
  },
  args: { tone: "open" },
} satisfies Meta<typeof MapRoute>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};

export const Closed: Story = { args: { tone: "closed" } };

export const Both: Story = {
  render: () => (
    <div className="sb-col" style={{ alignItems: "center", gap: 24 }}>
      <MapRoute tone="open" />
      <MapRoute tone="closed" />
    </div>
  ),
};
