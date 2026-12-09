import type { Meta, StoryObj } from "@storybook/react-vite";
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
  args: { god: "Перун", boon: "Громовой удар: критический удар бьёт второго врага молнией.", prayers: ["Пряжа", "Сглаз"] },
} satisfies Meta<typeof PantheonCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Available: Story = {};

export const Selected: Story = { args: { selected: true } };

export const Locked: Story = { args: { locked: true, god: "Велес", boon: "Скрытый путь: первый раунд боя враг тебя не замечает." } };
