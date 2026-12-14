import type { Meta, StoryObj } from "@storybook/react-vite";
import { MapLegend } from "./map-legend";

const meta = {
  title: "Components/Map legend",
  component: MapLegend,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The quiet row under the Заречье hex field. Three cell marks, each drawn as the hexagon it names: where the hero stands, a place that can be raided, and a cell that is closed or comes later. The land of the field is not part of this component.",
      },
    },
  },
} satisfies Meta<typeof MapLegend>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Marks: Story = {};
