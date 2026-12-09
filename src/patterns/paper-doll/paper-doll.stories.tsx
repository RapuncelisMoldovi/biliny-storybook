import type { Meta, StoryObj } from "@storybook/react-vite";
import type { DollSlot } from "./paper-doll";
import { PaperDoll } from "./paper-doll";

const left: DollSlot[] = [
  { slotName: "Оружие", itemName: "Меч железный", rarity: "common", art: "weapon" },
  { slotName: "Перчатки", itemName: "Рукавицы", rarity: "common", art: "gloves" },
  { slotName: "Кольцо", itemName: "Кольцо", rarity: "common", art: "ring" },
  { slotName: "Пояс", itemName: "Пояс", rarity: "common", art: "belt" },
  { slotName: "Сапоги", itemName: "Сапоги", rarity: "common", art: "boots" },
];

const right: DollSlot[] = [
  { slotName: "Шлем", itemName: "Шапка", rarity: "common", art: "helm" },
  { slotName: "Нагрудник", itemName: "Кольчуга", rarity: "solid", art: "chest" },
  { slotName: "Амулет", itemName: "Оберег", rarity: "rare", art: "amulet" },
  { slotName: "Поножи", itemName: "Ноговицы", rarity: "common", art: "legs" },
  { slotName: "Оберег", itemName: "Оберег-клык", rarity: "legendary", art: "charm" },
];

const meta = {
  title: "Patterns/Paper doll",
  component: PaperDoll,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Ten equipment slots and the 264×392 painted portrait between them. Empty slots repeat the silhouette dimmed " +
          "behind a dashed frame and keep the caption, so the player can see what is missing without hovering.",
      },
    },
  },
  args: { name: "Ведагор", cls: "Ратник", level: 5, left, right },
} satisfies Meta<typeof PaperDoll>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Geared: Story = {};

export const DivineRelic: Story = {
  name: "Divine relic",
  args: {
    left: left.map((slot) =>
      slot.slotName === "Оружие" ? { ...slot, itemName: "Меч зари", rarity: "divine" as const } : slot,
    ),
  },
};

export const Empty: Story = {
  args: {
    left: left.map((slot) => ({ ...slot, empty: true, itemName: undefined, rarity: undefined })),
    right: right.map((slot) => ({ ...slot, empty: true, itemName: undefined, rarity: undefined })),
  },
};
