import type { Meta, StoryObj } from "@storybook/react-vite";
import { TravelScreen } from "./travel-screen";

const meta = {
  title: "Screens/Путешествие",
  component: TravelScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    screen: true,
    docs: {
      description: {
        component:
          "The root screen: a 320 px rail, the 1120×756 map and a single action. The player token sits at Острог; " +
          "Курган stays locked until level 6. No back control — a root screen has nowhere to go back to.",
      },
    },
  },
  args: { state: "full", selected: "ostrog" },
} satisfies Meta<typeof TravelScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const OtherNode: Story = { args: { selected: "ves" } };

export const Loading: Story = { args: { state: "loading" } };

export const Error: Story = { args: { state: "error" } };
