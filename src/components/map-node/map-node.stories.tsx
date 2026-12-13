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
          "Diamond pin from the forged map. States match the prototype: idle, current (where the hero stands), selected, locked and later. Current and selected can sit on the same pin. Hover lifts the pin. Locked and later share the dashed diamond; the subtitle tells them apart.",
      },
    },
  },
  args: { name: "Заброшенная весь", state: "idle", glyph: "🏚️" },
} satisfies Meta<typeof MapNode>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {};

export const Current: Story = { args: { name: "Острог", sub: "ты здесь", state: "current", glyph: "🏰" } };

export const Selected: Story = { args: { state: "selected", glyph: "🏚️" } };

export const CurrentSelected: Story = {
  args: { name: "Острог", sub: "ты здесь", state: "current", selected: true, glyph: "🏰" },
};

export const Locked: Story = { args: { name: "Курган", sub: "нужен 6-й уровень", state: "locked", glyph: "💀" } };

export const Later: Story = { args: { name: "Часовня", sub: "экран позже", state: "later", glyph: "🕯️" } };

export const Hovered: Story = { args: { name: "Тихий бор", raised: true, glyph: "🌲" } };

export const AllStates: Story = {
  render: () => (
    <div className="sb-row" style={{ alignItems: "flex-start", gap: 24 }}>
      <MapNode name="Тихий бор" state="idle" glyph="🌲" />
      <MapNode name="Острог" sub="ты здесь" state="current" glyph="🏰" />
      <MapNode name="Заброшенная весь" state="selected" glyph="🏚️" />
      <MapNode name="Острог" sub="ты здесь" state="current" selected glyph="🏰" />
      <MapNode name="Курган" sub="нужен 6-й уровень" state="locked" glyph="💀" />
      <MapNode name="Часовня" sub="экран позже" state="later" glyph="🕯️" />
      <MapNode name="Поле" sub="экран позже" state="later" glyph="⚔️" />
    </div>
  ),
};
