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
          "The root screen: a 320 px rail with the section list, the free map and a 280 px destination card. " +
          "Four MVP destinations are open, eight landmarks are already on the land but switched off. " +
          "Travel is free — 0 «Силы» — and the three-fight run is the only thing that costs 5. " +
          "Курган names its level instead of starting a run; no back control, a root screen has nowhere to go back to.",
      },
    },
  },
  args: { state: "full", selected: "ves", current: "ostrog" },
} satisfies Meta<typeof TravelScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const OtherNode: Story = { args: { selected: "ostrog" } };

export const Locked: Story = { args: { selected: "kurgan" } };

export const Loading: Story = { args: { state: "loading" } };

export const Error: Story = { args: { state: "error" } };
