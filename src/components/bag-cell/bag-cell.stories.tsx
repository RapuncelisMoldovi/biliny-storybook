import type { Meta, StoryObj } from "@storybook/react-vite";
import type { GearArt } from "../../assets/gear";
import type { Rarity } from "../rarity/rarity";
import { BagCell } from "./bag-cell";

const ITEMS: { name: string; art: GearArt; rarity: Rarity }[] = [
  { name: "Меч железный", art: "weapon", rarity: "common" },
  { name: "Топор тяжёлый", art: "weapon", rarity: "solid" },
  { name: "Кинжал", art: "weapon", rarity: "common" },
  { name: "Рубаха льняная", art: "chest", rarity: "common" },
  { name: "Стёганый доспех", art: "chest", rarity: "solid" },
  { name: "Шлем", art: "helm", rarity: "common" },
  { name: "Ноговицы", art: "legs", rarity: "common" },
  { name: "Рукавицы", art: "gloves", rarity: "common" },
  { name: "Сапоги", art: "boots", rarity: "common" },
  { name: "Пояс", art: "belt", rarity: "common" },
  { name: "Кольцо", art: "ring", rarity: "common" },
  { name: "Оберег", art: "amulet", rarity: "common" },
  { name: "Зелье здоровья", art: "charm", rarity: "common" },
  { name: "Настой духа", art: "charm", rarity: "common" },
  { name: "Кольчужные поножи", art: "legs", rarity: "rare" },
  { name: "Шелом кованый", art: "helm", rarity: "epic" },
  { name: "Оберег-клык", art: "charm", rarity: "legendary" },
  { name: "Меч зари", art: "weapon", rarity: "divine" },
];

const meta = {
  title: "Components/Bag cell",
  component: BagCell,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "44 px bag cell, 8 px gutter, 14 columns. A filled cell carries a 2 px rarity frame and a 32 px item image; " +
          "an empty cell is still a focusable 44 px target with a 1 px muted frame. Recommended adds the gold ring " +
          "and the word «рекомендуется» to the accessible name. Colour is never the only rarity signal: the name carries the word.",
      },
    },
  },
  args: { label: "Меч зари", filled: true, rarity: "divine", art: "weapon" },
  argTypes: {
    rarity: { control: "select", options: ["common", "solid", "rare", "epic", "legendary", "divine"] },
    art: {
      control: "select",
      options: ["weapon", "chest", "helm", "legs", "gloves", "boots", "belt", "ring", "amulet", "charm"],
    },
    filled: { control: "boolean" },
    recommended: { control: "boolean" },
  },
} satisfies Meta<typeof BagCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {};

export const Empty: Story = { args: { label: "Пустая ячейка", filled: false } };

export const Recommended: Story = {
  args: { label: "Меч зари", filled: true, rarity: "divine", art: "weapon", recommended: true },
};

export const Rarities: Story = {
  name: "Every rarity",
  render: () => (
    <div className="sb-row" style={{ gap: 8 }}>
      {(["common", "solid", "rare", "epic", "legendary", "divine"] as Rarity[]).map((rarity) => (
        <BagCell key={rarity} label={`Предмет · ${rarity}`} filled rarity={rarity} art="weapon" />
      ))}
    </div>
  ),
};

export const Grid: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 44px)", gap: 8 }}>
      {Array.from({ length: 42 }, (_, index) => (
        <BagCell key={index} label={`Ячейка ${index + 1}`} />
      ))}
    </div>
  ),
};

export const Sparse: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 44px)", gap: 8 }}>
      {Array.from({ length: 42 }, (_, index) => {
        const item = ITEMS[index];
        return item ? (
          <BagCell key={index} label={item.name} filled rarity={item.rarity} art={item.art} />
        ) : (
          <BagCell key={index} label="Пустая ячейка" />
        );
      })}
    </div>
  ),
};
