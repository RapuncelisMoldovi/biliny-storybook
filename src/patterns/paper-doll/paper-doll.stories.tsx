import type { Meta, StoryObj } from "@storybook/react-vite";
import { PaperDoll } from "./paper-doll";

const left = [
  { slotName: "Шлем", itemName: "Шапка", rarity: "common" as const, glyph: "▲" },
  { slotName: "Доспех", itemName: "Кольчуга", rarity: "solid" as const, glyph: "▣" },
  { slotName: "Перчатки", itemName: "Рукавицы", rarity: "common" as const, glyph: "✋" },
  { slotName: "Поножи", itemName: "Ноговицы", rarity: "common" as const, glyph: "Ⅱ" },
  { slotName: "Сапоги", itemName: "Сапоги", rarity: "rare" as const, glyph: "▽" },
];

const right = [
  { slotName: "Оружие", itemName: "Меч железный", rarity: "common" as const, glyph: "⚔" },
  { slotName: "Щит", empty: true },
  { slotName: "Амулет", itemName: "Оберег", rarity: "epic" as const, glyph: "◈" },
  { slotName: "Плащ", itemName: "Плащ", rarity: "common" as const, glyph: "◤" },
  { slotName: "Кольцо", empty: true },
];

const meta = {
  title: "Patterns/Paper doll",
  component: PaperDoll,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Ten equipment slots and the portrait between them. Empty slots keep the caption and the dashed border, so the " +
          "player can see what is missing without hovering.",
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
    right: right.map((slot) =>
      slot.slotName === "Амулет"
        ? { ...slot, itemName: "Оберег Сварога", rarity: "divine" as const }
        : slot,
    ),
  },
};

export const Empty: Story = {
  args: {
    left: left.map((slot) => ({ ...slot, empty: true, itemName: undefined })),
    right: right.map((slot) => ({ ...slot, empty: true, itemName: undefined })),
  },
};
