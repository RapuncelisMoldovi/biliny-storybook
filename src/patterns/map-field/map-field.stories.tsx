import type { Meta, StoryObj } from "@storybook/react-vite";
import { mapDestinations, mapOrigin } from "../../fixtures";
import { MapField } from "./map-field";

const meta = {
  title: "Patterns/Map field",
  component: MapField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The middle column of the Заречье map: a flat field of 36 pointy-top cells, six by six, one picture per cell, masked to the hexagon in CSS. Острог stands on the origin cell at the bottom-left corner, as on the sketch. The twelve destinations are cells (Components/Map node); the other 24 cells are terrain and never a control. Selecting a cell moves the selection only: the mark of the hero's current point never moves, and the one action of a place lives on the destination card and on the bar of the wide view. While the field would keep less than 90 % of its size, the frame shows the same destinations as Patterns/Map list. Mist, ravens and the wind are the screen's ambient layer and are not part of this pattern.",
      },
    },
  },
  args: { places: mapDestinations, origin: mapOrigin, defaultSelected: "ves", defaultExpanded: false, width: 666 },
} satisfies Meta<typeof MapField>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An open place is selected: a gold route from the hero's cell and the raid action. */
export const Default: Story = {};

/** The place locked by level: a muted route and the reason in place of the action. */
export const LockedSelected: Story = { args: { defaultSelected: "kurgan" } };

/** The hero's own point is selected: no route, and «Войти в Острог». */
export const CurrentSelected: Story = { args: { defaultSelected: "ostrog" } };

/** After «На всю ширину»: the frame fills its row and the bar carries the selection and the action. */
export const Expanded: Story = {
  args: { defaultExpanded: true },
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", padding: 16 }}>
        <Story />
      </div>
    ),
  ],
};

/** A column too narrow for the field (512 px keeps 85 %): the list, without zoom tools. */
export const Narrow: Story = {
  args: { width: 512 },
  decorators: [
    (Story) => (
      <div style={{ width: 512 }}>
        <Story />
      </div>
    ),
  ],
};
