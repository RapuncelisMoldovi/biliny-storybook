import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { mapDestinations, mapOrigin } from "../../fixtures";
import { MapList } from "./map-list";

const meta = {
  title: "Patterns/Map list",
  component: MapList,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The narrow frame of the Заречье map. When the frame is too narrow for the hex field, the same twelve destinations become this list, with the same states and the same Tab order: where the hero stands first, then the open places, the locked one and the future ones. Every row is one large target; the destination card below it still holds the only action.",
      },
    },
  },
  decorators: [
    (Story, context) => {
      const [selected, setSelected] = useState(context.args.selected);
      return (
        <div style={{ width: 512 }}>
          <Story args={{ ...context.args, selected, onSelect: setSelected }} />
        </div>
      );
    },
  ],
  args: { places: mapDestinations, origin: mapOrigin, selected: "ves" },
} satisfies Meta<typeof MapList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LockedSelected: Story = { args: { selected: "kurgan" } };

export const CurrentSelected: Story = { args: { selected: "ostrog" } };
