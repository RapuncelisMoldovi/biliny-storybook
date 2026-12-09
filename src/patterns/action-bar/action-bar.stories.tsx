import type { Meta, StoryObj } from "@storybook/react-vite";
import { combatActions } from "../../fixtures";
import { ActionBar } from "./action-bar";

const meta = {
  title: "Patterns/Action bar",
  component: ActionBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The 88 px footer. Combat shows eleven actions, each with its spirit cost under the label; travel shows one " +
          "primary action and a hint. Colour marks the ultimate (gold) and prayers (blue), never the position alone.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 1440 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Combat: Story = { args: { actions: combatActions } };

export const Travel: Story = {
  args: {
    hint: (
      <>
        До веси — <b>2 перехода</b>. Сил хватит на 7.
      </>
    ),
    action: { label: "Идти · 1 сила" },
  },
};
