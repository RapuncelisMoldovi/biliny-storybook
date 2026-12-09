import type { Meta, StoryObj } from "@storybook/react-vite";
import { RailNav } from "./rail-nav";

const items = [
  { key: "map", label: "Карта", current: true },
  { key: "hero", label: "Герой" },
  { key: "journal", label: "Журнал", note: "экран позже" },
  { key: "merchant", label: "Торговец" },
  { key: "shrine", label: "Капище" },
];

const meta = {
  title: "Patterns/Rail nav",
  component: RailNav,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The section list of the map's rail: 44 px rows, 4 apart, one list and no second menu. The current row is a " +
          "link that leads back; a section without a screen is `aria-disabled` with its reason on the right.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 288, padding: 16, background: "var(--panel-2)" }}>
        <Story />
      </div>
    ),
  ],
  args: { items },
} satisfies Meta<typeof RailNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MapCurrent: Story = {};

export const HeroCurrent: Story = {
  args: { items: items.map((item) => ({ ...item, current: item.key === "hero" })) },
};
