import type { Meta, StoryObj } from "@storybook/react-vite";
import { SKILL_ART } from "../../assets/skills";
import { PantheonCard } from "./pantheon-card";

const meta = {
  title: "Patterns/Pantheon card",
  component: PantheonCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A patron god: the boon, the two prayers it grants, and whether this character already follows it.",
      },
    },
  },
  args: {
    god: "Мокошь",
    boon: "+15% к получаемому лечению",
    prayers: [{ name: "Пряжа", icon: SKILL_ART.pryazha }, "Нить судьбы"],
  },
} satisfies Meta<typeof PantheonCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Available: Story = {};

export const Selected: Story = { args: { selected: true } };

export const Locked: Story = {
  args: {
    locked: true,
    god: "Велес",
    boon: "+10 к максимуму Духа",
    prayers: ["Навий шёпот", { name: "Сглаз", icon: SKILL_ART.sglaz }],
  },
};
