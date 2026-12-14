import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { Button } from "./button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          "The two forged buttons from the prototype. Iron (btn-slavic) is the ordinary action. " +
          "Gold confirms: «Да, подтвердить», «Надеть». Hover lifts the button and runs a metal sheen. " +
          "A disabled iron button fades to 40%. A disabled gold button fades to 36% and greys out.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    variant: { control: "inline-radio", options: ["default", "gold", "primary"] },
    disabled: { control: "boolean" },
    pending: { control: "boolean" },
    wide: { control: "boolean" },
    square: { control: "boolean" },
    display: { control: "boolean" },
  },
  args: { children: "Отмена", size: "md", variant: "default" },
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = (children: ReactNode) => <div className="sb-row">{children}</div>;

export const Iron: Story = {};

export const Gold: Story = { args: { children: "Да, подтвердить", variant: "gold" } };

/** The confirm dialog: iron cancels, gold confirms. */
export const Confirm: Story = {
  render: () => row(
    <>
      <Button>Отмена</Button>
      <Button variant="gold">Да, подтвердить</Button>
    </>,
  ),
};

/** Item card: gold wears the item, iron sells it. */
export const ItemActions: Story = {
  render: () => (
    <div className="sb-row" style={{ width: 360 }}>
      <Button variant="gold" size="lg" wide>
        Надеть
      </Button>
      <Button size="lg" wide>
        Продать
      </Button>
    </div>
  ),
};

/** Header return. Cinzel, wide tracking, an amber mark. */
export const Travel: Story = {
  args: { children: "Путешествие", display: true, icon: "◄" },
};

export const Sound: Story = {
  args: { children: "Звук: ВКЛ", size: "sm", icon: "🔊" },
};

export const Close: Story = {
  args: { children: "×", square: true, "aria-label": "Закрыть" },
};

export const Respec: Story = {
  render: () => (
    <div style={{ width: 360 }}>
      <Button wide icon="↺">
        Сброс характеристик — 1 златник
      </Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => row(
    <>
      <Button disabled>Продать выбранное</Button>
      <Button variant="gold" disabled>
        Продать выбранное
      </Button>
    </>,
  ),
};

/** Frozen hover and focus, so the metal sheen and the gold ring can be reviewed. */
export const States: Story = {
  render: () => row(
    <>
      <Button className="is-hover">Наведение</Button>
      <Button variant="gold" className="is-hover">
        Наведение
      </Button>
      <Button className="is-focus">Фокус</Button>
    </>,
  ),
};

export const Link: Story = {
  args: {
    children: "Капище ►",
    href: "#shrine",
    onClick: (event) => event.preventDefault(),
  },
};

/** A disabled or pending anchor keeps link semantics but is inert: no tab stop, no navigation. */
export const DisabledLink: Story = {
  name: "Disabled and pending links",
  render: () => row(
    <>
      <Button href="#hero" disabled>
        Лист героя
      </Button>
      <Button href="#travel" pending>
        Сохраняется
      </Button>
    </>,
  ),
};
