import type { Meta, StoryObj } from "@storybook/react-vite";
import { OstrogScreen } from "./ostrog-screen";

const meta = {
  title: "Screens/Острог",
  component: OstrogScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Острог Заречья from `prototype/screens/ostrog.html`. Day/night panorama with six building pins, a 2:3 NPC portrait stage (`npc_priest`, `npc_voevoda`, `npc_tavern` plus PNG slots for pending NPCs), free healer recovery, and navigation to Лавка, Капище and Герой.",
      },
    },
  },
} satisfies Meta<typeof OstrogScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NightWatch: Story = {};

export const GoldenHour: Story = {
  args: { mood: "day" },
};

export const WoundedAtHealer: Story = {
  args: {
    selectedPlace: "healer",
    hp: { value: 68, max: 140 },
    sp: { value: 12, max: 30 },
  },
};

export const PriestSelected: Story = {
  args: { selectedPlace: "priest" },
};

export const LaterPlaceVoevoda: Story = {
  args: { selectedPlace: "voevoda" },
};
