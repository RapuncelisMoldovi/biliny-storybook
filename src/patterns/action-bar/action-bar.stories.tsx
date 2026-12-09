import type { Meta, StoryObj } from "@storybook/react-vite";
import { combatSkills } from "../../fixtures";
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
          "The 88 px footer. Combat carries eleven 64 px squares: the art sits inside, the cost on a corner badge, and " +
          "the name with its description opens on hover or keyboard focus. The retreat sits on the far right. Travel " +
          "keeps one primary action and a hint.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", minWidth: 960 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Combat: Story = { args: { skills: combatSkills } };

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
