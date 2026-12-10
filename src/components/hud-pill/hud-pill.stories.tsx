import type { Meta, StoryObj } from "@storybook/react-vite";
import { HudPill } from "./hud-pill";

const meta = {
  title: "Components/HUD pill",
  component: HudPill,
  tags: ["autodocs"],
  args: { label: "Силы", value: "14/20" },
} satisfies Meta<typeof HudPill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Stamina: Story = {};

export const Purse: Story = { args: { label: "Сребро", value: "2 зл 50 ср" } };

export const Level: Story = { args: { label: "Уровень", value: "5" } };

export const Row: Story = {
  render: () => (
    <div className="sb-row">
      <HudPill label="Силы" value="14/20" />
      <HudPill label="Сребро" value="2 зл 50 ср" />
      <HudPill label="Уровень" value="5" />
    </div>
  ),
};
