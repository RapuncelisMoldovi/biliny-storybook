import type { Meta, StoryObj } from "@storybook/react-vite";
import kurganArt from "../../assets/locations/kurgan.png";
import ostrogArt from "../../assets/locations/ostrog.png";
import poleArt from "../../assets/locations/pole.png";
import vesArt from "../../assets/locations/ves.png";
import { DestinationCard } from "./destination-card";

const raid = {
  name: "Заброшенная весь",
  summary:
      "Локация 1–3-го уровня. Три боя; начало вылазки стоит 5 Сил. Дым стелется над покосившимися избами, а в погребах прячется нежить.",
  facts: [
    { label: "Переход", value: "0 Сил" },
    { label: "Вылазка", value: "3 боя · 5 Сил" },
  ],
  action: { label: "К вылазке (5 Сил)", href: "#expedition" },
  art: vesArt,
};

const meta = {
  title: "Patterns/Destination card",
  component: DestinationCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The point card beside the Заречье hex field. Four kinds match the prototype: a place open for a raid, the hero's current point, a place locked by level, and a landmark whose screen comes later. The badge carries the kind in a mark as well as in colour; a locked place shows a drawn lock. The action is the only control that enters the place.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: { ...raid, kind: "available" },
} satisfies Meta<typeof DestinationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Available: Story = {};

export const Current: Story = {
  args: {
    name: "Острог",
    kind: "current",
    summary: "Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя.",
    facts: [
      { label: "Переход", value: "0 Сил" },
      { label: "Лечение", value: "Бесплатно" },
    ],
    action: { label: "Войти в Острог", href: "#ostrog" },
    art: ostrogArt,
  },
};

export const Locked: Story = {
  args: {
    name: "Курган",
    kind: "locked",
    reason: "Нужен 6-й уровень",
    summary: "Локация 6–10-го уровня.",
    facts: [],
    action: undefined,
    art: kurganArt,
  },
};

export const Later: Story = {
  args: {
    name: "Поле",
    kind: "later",
    reason: "Позже",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    facts: [],
    action: undefined,
    art: poleArt,
  },
};

export const AllKinds: Story = {
  render: () => (
    <div className="sb-row" style={{ alignItems: "flex-start", gap: 16 }}>
      <div style={{ width: 280 }}>
        <DestinationCard {...raid} />
      </div>
      <div style={{ width: 280 }}>
        <DestinationCard
          name="Острог"
          kind="current"
          summary="Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя."
          facts={[
            { label: "Переход", value: "0 Сил" },
            { label: "Лечение", value: "Бесплатно" },
          ]}
          action={{ label: "Войти в Острог" }}
        />
      </div>
      <div style={{ width: 280 }}>
        <DestinationCard name="Курган" kind="locked" reason="Нужен 6-й уровень" summary="Локация 6–10-го уровня." />
      </div>
      <div style={{ width: 280 }}>
        <DestinationCard
          name="Поле"
          kind="later"
          reason="Позже"
          summary="Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград."
        />
      </div>
    </div>
  ),
};
