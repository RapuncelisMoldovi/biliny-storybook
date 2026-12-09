import type { Meta, StoryObj } from "@storybook/react-vite";
import { ExpeditionBoardScreen } from "./expedition-board-screen";

const meta = {
  title: "Screens/Доска вылазок",
  component: ExpeditionBoardScreen,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    screen: true,
    docs: { description: { component: "Three locations with their level bands and force cost. Курган stays visibly closed until level 6." } },
  },
  args: {},
} satisfies Meta<typeof ExpeditionBoardScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};
