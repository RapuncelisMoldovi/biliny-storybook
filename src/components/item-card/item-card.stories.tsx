import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/button";
import { ItemCard } from "./item-card";

const meta = {
  title: "Components/Item card",
  component: ItemCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The item tooltip. Opens on hover and on focus, clamps inside its column and stays open while the pointer is " +
          "inside it. The action buttons are the only interactive part.",
      },
    },
  },
  args: {
    title: "Меч железный",
    rarity: "common",
    meta: "Оружие · ур. 1",
    children: <>+10% к урону. Тяжёлый, но надёжный.</>,
    actions: (
      <>
        <Button size="sm" wide variant="primary">
          Надеть
        </Button>
        <Button size="sm" wide variant="ghost">
          Продать · 40 ср
        </Button>
      </>
    ),
  },
} satisfies Meta<typeof ItemCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Common: Story = {};

export const Legendary: Story = {
  args: {
    title: "Клинок Перуна",
    rarity: "legendary",
    meta: "Оружие · ур. 8",
    children: <>+45% к урону. При критическом ударе бьёт молнией.</>,
  },
};

/** The sacred frame: the same border light as the slot, at card scale. */
export const Divine: Story = {
  args: {
    title: "Оберег Сварога",
    rarity: "divine",
    meta: "Амулет · ур. 10",
    children: <>+60% к защите. Раз в бой полностью восстанавливает дух.</>,
  },
};

export const WithoutActions: Story = { args: { actions: undefined, rarity: "rare", title: "Пряжа Мокоши" } };
