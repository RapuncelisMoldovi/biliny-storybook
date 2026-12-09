import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bar } from "./bar";

const meta = {
  title: "Components/Bar",
  component: Bar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A resource track. Kind picks the colour, never the caller: health is blood, spirit is blue, experience is khaki. " +
          "The value is mocked here; in game the server owns it and the client only renders it.",
      },
    },
  },
  args: { kind: "hp", value: 96, max: 130, label: "Здоровье 96 из 130" },
  argTypes: {
    kind: { control: "inline-radio", options: ["hp", "sp", "xp", "forces"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    value: { control: { type: "range", min: 0, max: 130 } },
    max: { control: { type: "number" } },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Bar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Health: Story = {};

export const Spirit: Story = {
  args: { kind: "sp", value: 22, max: 30, label: "Дух 22 из 30" },
};

export const Experience: Story = {
  args: { kind: "xp", value: 340, max: 800, label: "Опыт 340 из 800" },
};

export const Empty: Story = { args: { value: 0, label: "Здоровье 0 из 130" } };

export const Full: Story = { args: { value: 130, label: "Здоровье 130 из 130" } };

export const Sizes: Story = {
  render: () => (
    <div className="sb-col" style={{ width: 320 }}>
      <Bar kind="hp" size="sm" value={96} max={130} label="Малое" />
      <Bar kind="hp" size="md" value={96} max={130} label="Среднее" />
      <Bar kind="hp" size="lg" value={96} max={130} label="Большое" />
    </div>
  ),
};
