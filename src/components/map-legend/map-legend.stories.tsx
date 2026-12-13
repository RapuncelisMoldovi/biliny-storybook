import type { Meta, StoryObj } from "@storybook/react-vite";
import { MapLegend } from "./map-legend";

const meta = {
  title: "Components/Map legend",
  component: MapLegend,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The plate in the corner of the Заречье map. Three marks: the hero's current point, a place that can be raided, and a landmark that is not open yet. The terrain of the map is not part of this component.",
      },
    },
  },
} satisfies Meta<typeof MapLegend>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Marks: Story = {};
