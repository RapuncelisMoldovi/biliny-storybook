import type { Meta, StoryObj } from "@storybook/react-vite";
import { PantheonScreen } from "./pantheon-screen";

const meta = {
  title: "Screens/Капище",
  component: PantheonScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    screen: true,
    docs: { description: { component: "The pantheon: three patrons, one selected, one locked. The boon is a sentence, not a stat table." } },
  },
  args: {},
} satisfies Meta<typeof PantheonScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};
