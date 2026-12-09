import type { Meta, StoryObj } from "@storybook/react-vite";
import { CombatScreen } from "./combat-screen";

const meta = {
  title: "Screens/Бой",
  component: CombatScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    screen: true,
    docs: {
      description: {
        component:
          "Combat. Round 4 of 7, the enemy at 38 of 80, eleven actions with their costs. Leaving is an action: the " +
          "back control is labelled as a retreat.",
      },
    },
  },
  args: { state: "full", enemyHp: 38, playerHp: 96 },
} satisfies Meta<typeof CombatScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const EnemyNearlyDead: Story = { args: { enemyHp: 12 } };

export const PlayerWounded: Story = { args: { playerHp: 18 } };

export const Loading: Story = { args: { state: "loading" } };
