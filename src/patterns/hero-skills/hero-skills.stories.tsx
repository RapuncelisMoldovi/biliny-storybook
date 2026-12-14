import type { Meta, StoryObj } from "@storybook/react-vite";
import { heroSkills } from "../../fixtures";
import { HeroSkills } from "./hero-skills";

const meta = {
  title: "Patterns/Hero skills",
  component: HeroSkills,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The hero sheet's class skill list. Every skill shows its unlock level, cost and cooldown; an unlocked regular " +
          "skill shows its current rank and an ultimate shows no rank. A locked row explains the level that opens it. " +
          "The description is the rank-scaled copy from the server, never computed here.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 880 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    skills: heroSkills,
    classLabel: "Ратник · уровень 5",
  },
} satisfies Meta<typeof HeroSkills>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Without painted art the row keeps its name, rank and copy; no placeholder box is invented. */
export const WithoutIcons: Story = {
  name: "Without painted art",
  args: { skills: heroSkills.map((skill) => ({ ...skill, icon: undefined })) },
};
