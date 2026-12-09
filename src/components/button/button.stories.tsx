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
          "The workhorse action. Three fixed heights (32 / 44 / 52), five variants, one radius. " +
          "With `href` it renders a real anchor, so Ctrl-click and middle-click survive; everything else is a native button. " +
          "One `primary` per view; `gold` is reserved for the ultimate; a disabled button keeps its label.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"], description: "Fixed height: 32, 44 or 52." },
    variant: {
      control: "select",
      options: ["default", "primary", "gold", "blue", "ghost"],
      description: "Default is the workhorse; primary is the single main action.",
    },
    disabled: { control: "boolean" },
    pending: { control: "boolean", description: "Async action in flight; keeps focus, blocks the pointer." },
    wide: { control: "boolean" },
  },
  args: { children: "В бой", size: "md", variant: "default" },
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = (children: ReactNode) => <div className="sb-row">{children}</div>;

export const Default: Story = {};

/** S 32 · M 44 · L 52. Height is fixed; padding and font step with it. */
export const Sizes: Story = {
  render: () => row(
    <>
      <Button size="sm">Малое S</Button>
      <Button size="md">Среднее M</Button>
      <Button size="lg">Большое L</Button>
    </>,
  ),
};

/** Every size works with every variant. Two variants at three sizes, as a sanity check. */
export const SizesAndVariants: Story = {
  name: "Sizes × variants",
  render: () => {
    const variants = ["primary", "gold"] as const;
    const sizes = ["sm", "md", "lg"] as const;
    return (
      <div className="sb-col">
        {variants.map((variant) => (
          <div className="sb-row" key={variant}>
            {sizes.map((size) => (
              <Button key={size} variant={variant} size={size}>
                {size} {variant}
              </Button>
            ))}
          </div>
        ))}
      </div>
    );
  },
};

/** Default is the workhorse; primary is the single main action; gold marks the ultimate; blue marks a prayer; ghost is quiet. */
export const Variants: Story = {
  render: () => row(
    <>
      <Button>Обычная</Button>
      <Button variant="primary">Главная</Button>
      <Button variant="gold">Ультимативная</Button>
      <Button variant="blue">Молитва</Button>
      <Button variant="ghost">Тихая</Button>
    </>,
  ),
};

/** Hover and press are live; focus, disabled and pending are frozen here so they can be reviewed. */
export const States: Story = {
  render: () => row(
    <>
      <Button>Обычное</Button>
      <Button className="is-hover">Наведение</Button>
      <Button className="is-focus">Фокус</Button>
      <Button disabled>Недоступно</Button>
      <Button pending aria-label="Сохраняется">
        Сохраняется
      </Button>
    </>,
  ),
};

/** A 16 px icon sits 8 px before the label; an icon-only button needs an aria-label. */
export const WithIcon: Story = {
  render: () => row(
    <>
      <Button icon="⚔">В бой</Button>
      <Button variant="primary" icon="✦">
        Надеть
      </Button>
      <Button aria-label="Назад" icon="←" />
    </>,
  ),
};

/** Wide fills its container; the default hugs its label. */
export const Width: Story = {
  render: () => (
    <div className="sb-col sb-col--320">
      <Button wide>Лист героя</Button>
      <Button variant="primary" wide>
        Идти · 1 сила
      </Button>
      <Button>Обычная</Button>
    </div>
  ),
};

/** Navigation renders a real anchor, so Ctrl-click and middle-click keep working. */
export const Link: Story = {
  render: () => row(
    <>
      <Button href="#hero" onClick={(event) => event.preventDefault()}>
        Лист героя
      </Button>
      <Button variant="ghost" href="#travel" onClick={(event) => event.preventDefault()}>
        Назад на карту
      </Button>
    </>,
  ),
};

/** The full 3 × 5 matrix in one frame — the only story that needs a custom render. */
export const Matrix: Story = {
  render: () => (
    <div className="sb-col">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div className="sb-row" key={size}>
          {(["default", "primary", "gold", "blue", "ghost"] as const).map((variant) => (
            <Button key={variant} size={size} variant={variant}>
              {size} · {variant}
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
};
