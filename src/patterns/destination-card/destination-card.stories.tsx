import type { Meta, StoryObj } from "@storybook/react-vite";
import { DestinationCard } from "./destination-card";

const meta = {
  title: "Patterns/Destination card",
  component: DestinationCard,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The 280 px right column of the free map. It names the selected destination, states what it costs and carries " +
          "the one action that confirms it: travel is free, a three-fight run costs 5 «Силы». A locked destination keeps " +
          "its label, names the level it needs and disables the action instead of hiding it.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", minHeight: 520 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    name: "Заброшенная весь",
    summary: "Локация 1–3-го уровня. Три боя; начало вылазки стоит 5 Сил.",
    facts: [
      { label: "Переход", value: "0 Сил" },
      { label: "Вылазка", value: "3 боя · 5 Сил" },
    ],
    action: { label: "К вылазке", href: "#expedition" },
    hint: "Выбор не перемещает героя. Подтверди действие, когда будешь готов.",
  },
} satisfies Meta<typeof DestinationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Available: Story = {};

export const Current: Story = {
  args: {
    name: "Острог",
    summary: "Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя.",
    status: { text: "◎ Текущая точка" },
    facts: [
      { label: "Переход", value: "0 Сил" },
      { label: "Лечение", value: "Бесплатно" },
    ],
    action: { label: "Войти в Острог", href: "#ostrog" },
  },
};

export const Locked: Story = {
  args: {
    name: "Курган",
    summary: "Локация 6–10-го уровня.",
    status: { text: "Нужен 6-й уровень. Выбрать другую точку можно без потери Сил.", tone: "muted" },
    facts: [],
    action: { label: "Нужен 6-й уровень", disabled: true },
  },
};

export const FutureLandmark: Story = {
  args: {
    name: "Поле",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    status: { text: "Экран позже. Выбрать другую точку можно без потери Сил.", tone: "muted" },
    facts: [],
    action: { label: "Экран позже", disabled: true },
  },
};
