import type { Meta, StoryObj } from "@storybook/react-vite";
import { MapNode } from "./map-node";

const meta = {
  title: "Components/Map node",
  component: MapNode,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Diamond pin from the forged map. States match the prototype: idle, current (where the hero stands), selected, locked and later.",
      },
    },
  },
  args: { name: "Заброшенная весь", sub: "вылазка", state: "idle" },
} satisfies Meta<typeof MapNode>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {};

export const Current: Story = { args: { name: "Острог", sub: "ты здесь", state: "current", glyph: "⌂" } };

export const Selected: Story = { args: { state: "selected" } };

export const Locked: Story = { args: { name: "Курган", sub: "нужен 6-й уровень", state: "locked" } };

export const Later: Story = { args: { name: "Поле", sub: "экран позже", state: "later" } };

export const AllStates: Story = {
  render: () => (
    <div className="sb-row" style={{ alignItems: "flex-start", gap: 24 }}>
      <MapNode name="Тихий бор" state="idle" />
      <MapNode name="Острог" sub="ты здесь" state="current" />
      <MapNode name="Заброшенная весь" state="selected" />
      <MapNode name="Курган" sub="нужен 6-й уровень" state="locked" />
      <MapNode name="Поле" sub="экран позже" state="later" />
    </div>
  ),
};
