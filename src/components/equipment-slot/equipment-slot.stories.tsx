import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Rarity } from "../rarity/rarity";
import { EquipmentSlot } from "./equipment-slot";

const meta = {
  title: "Components/Equipment slot",
  component: EquipmentSlot,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One of ten gear slots: 56 px, a 2 px rarity border, an 8 px shape badge and a 16 px caption line. " +
          "The item name is never truncated on screen — it lives in the accessible name and the tooltip.",
      },
    },
  },
  args: { slotName: "Оружие", itemName: "Меч железный", rarity: "common", glyph: "⚔" },
  argTypes: {
    rarity: { control: "select", options: ["common", "solid", "rare", "epic", "legendary", "divine"] },
    empty: { control: "boolean" },
  },
} satisfies Meta<typeof EquipmentSlot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {};

export const Empty: Story = { args: { empty: true, itemName: undefined } };

export const Rarities: Story = {
  render: () => (
    <div className="sb-row" style={{ gap: 0 }}>
      {(["common", "solid", "rare", "epic", "legendary", "divine"] as Rarity[]).map((rarity) => (
        <EquipmentSlot key={rarity} slotName="Слот" itemName="Предмет" rarity={rarity} glyph="◆" />
      ))}
    </div>
  ),
};

export const PaperDoll: Story = {
  render: () => (
    <div className="sb-row" style={{ gap: 0 }}>
      <EquipmentSlot slotName="Шлем" itemName="Шапка" rarity="common" glyph="▲" />
      <EquipmentSlot slotName="Доспех" itemName="Кольчуга" rarity="solid" glyph="▣" />
      <EquipmentSlot slotName="Оружие" itemName="Меч железный" rarity="rare" glyph="⚔" />
      <EquipmentSlot slotName="Щит" empty />
      <EquipmentSlot slotName="Перчатки" itemName="Рукавицы" rarity="common" glyph="✋" />
    </div>
  ),
};
