import type { Meta, StoryObj } from "@storybook/react-vite";
import { MapRoute } from "./map-route";

const meta = {
  title: "Components/Map route",
  component: MapRoute,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The dashed path the prototype draws from the hero's current point to the selected one. Gold when the place can be visited, muted when it is locked or later. The land, river and standing roads stay on the map canvas and are not in the gallery.",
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
    <div className="sb-row" style={{ alignItems: "center", gap: 24 }}>
      <MapRoute tone="open" />
      <MapRoute tone="closed" />
    </div>
  ),
};
