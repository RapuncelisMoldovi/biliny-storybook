import type { Meta, StoryObj } from "@storybook/react-vite";
import { OstrogScreen } from "./ostrog-screen";

const meta = {
  title: "Screens/Острог",
  component: OstrogScreen,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", screen: true, docs: { description: { component: "The hub. Four destinations, each one click away; nothing here can kill the character." } } },
  args: {},
} satisfies Meta<typeof OstrogScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};
