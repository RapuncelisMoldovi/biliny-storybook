import type { Meta, StoryObj } from "@storybook/react-vite";
import { CharacterCreationScreen } from "./character-creation-screen";

const meta = {
  title: "Screens/Сотворение героя",
  component: CharacterCreationScreen,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", screen: true, docs: { description: { component: "Class selection with the real four classes, then the name. The card is a toggle, so `aria-pressed` carries the choice." } } },
  args: { selected: "ratnik" },
} satisfies Meta<typeof CharacterCreationScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ratnik: Story = {};

export const Volhv: Story = { args: { selected: "volhv" } };
