import type { Meta, StoryObj } from "@storybook/react-vite";
import type { GearArt } from "../../assets/gear";
import type { Rarity } from "../rarity/rarity";
import { EquipmentSlot } from "./equipment-slot";

const SLOTS: { slotName: string; art: GearArt }[] = [
  { slotName: "Оружие", art: "weapon" },
  { slotName: "Перчатки", art: "gloves" },
  { slotName: "Кольцо", art: "ring" },
  { slotName: "Пояс", art: "belt" },
  { slotName: "Сапоги", art: "boots" },
  { slotName: "Шлем", art: "helm" },
  { slotName: "Нагрудник", art: "chest" },
  { slotName: "Амулет", art: "amulet" },
  { slotName: "Поножи", art: "legs" },
  { slotName: "Оберег", art: "charm" },
];

const meta = {
  title: "Components/Equipment slot",
  component: EquipmentSlot,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One of ten gear slots: 56 px, a 2 px rarity border, a 48 px painted silhouette and a 16 px caption line. " +
          "An empty slot repeats the silhouette at 70% opacity, 30% grayscale and 1.15 brightness behind a dashed frame. " +
          "The item name lives in the accessible name; the selected state is the gold frame the player sees after a click.",
      },
    },
  },
  args: { slotName: "Оружие", itemName: "Меч зари", rarity: "divine", art: "weapon" },
  argTypes: {
    rarity: { control: "select", options: ["common", "solid", "rare", "epic", "legendary", "divine"] },
    art: {
      control: "select",
      options: ["weapon", "chest", "helm", "legs", "gloves", "boots", "belt", "ring", "amulet", "charm"],
    },
    empty: { control: "boolean" },
    selected: { control: "boolean" },
  },
} satisfies Meta<typeof EquipmentSlot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {};

export const Empty: Story = { args: { empty: true, itemName: undefined } };

export const Selected: Story = {
  name: "Selected empty slot",
  args: { empty: true, itemName: undefined, selected: true },
};

export const PlaceholderArt: Story = {
  name: "All ten placeholders",
  render: () => (
    <div className="sb-row" style={{ gap: 0 }}>
      {SLOTS.map((slot) => (
        <EquipmentSlot key={slot.slotName} slotName={slot.slotName} art={slot.art} empty />
      ))}
    </div>
  ),
};

export const Rarities: Story = {
  render: () => (
    <div className="sb-row" style={{ gap: 0 }}>
      {(["common", "solid", "rare", "epic", "legendary", "divine"] as Rarity[]).map((rarity) => (
        <EquipmentSlot key={rarity} slotName="Слот" itemName="Предмет" rarity={rarity} art="weapon" />
      ))}
    </div>
  ),
};

export const PaperDoll: Story = {
  render: () => (
    <div className="sb-row" style={{ gap: 0 }}>
      <EquipmentSlot slotName="Оружие" itemName="Меч железный" rarity="common" art="weapon" />
      <EquipmentSlot slotName="Нагрудник" itemName="Кольчуга" rarity="solid" art="chest" />
      <EquipmentSlot slotName="Шлем" itemName="Шапка" rarity="rare" art="helm" />
      <EquipmentSlot slotName="Оберег" empty art="charm" />
      <EquipmentSlot slotName="Перчатки" itemName="Рукавицы" rarity="epic" art="gloves" />
    </div>
  ),
};
