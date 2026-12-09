import type { Meta, StoryObj } from "@storybook/react-vite";
import { ICON_NAMES, Icon, type IconName } from "./icon";

const meta = {
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Painted 64 px sources shown at 16, 20, 24 or 32. Gold and silver mark the purse, the heart marks health " +
          "next to its bar. The icons are decorative by default: the pill, row or bar already carries the name, so a " +
          "screen reader does not hear «Здоровье» twice.",
      },
    },
  },
  args: { name: "gold", size: 32 },
  argTypes: {
    name: { control: "inline-radio", options: Object.keys(ICON_NAMES) },
    size: { control: "inline-radio", options: [16, 20, 24, 32] },
    label: { control: "text" },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gold: Story = {};

export const Silver: Story = { args: { name: "silver" } };

export const Heart: Story = { args: { name: "heart" } };

export const Set: Story = {
  render: () => (
    <div className="sb-row" style={{ gap: 24 }}>
      {(Object.keys(ICON_NAMES) as IconName[]).map((name) => (
        <div key={name} className="sb-col" style={{ alignItems: "center", gap: 8 }}>
          <Icon name={name} size={32} />
          <span className="muted" style={{ fontSize: 12 }}>
            {ICON_NAMES[name]}
          </span>
          <code className="dim" style={{ fontSize: 12 }}>
            {name}
          </code>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <div className="sb-row" style={{ gap: 16 }}>
        {[16, 20, 24, 32].map((size) => (
          <Icon key={`gold-${size}`} name="gold" size={size as 16 | 20 | 24 | 32} />
        ))}
      </div>
      <div className="sb-row" style={{ gap: 16 }}>
        {[16, 20, 24, 32].map((size) => (
          <Icon key={`heart-${size}`} name="heart" size={size as 16 | 20 | 24 | 32} />
        ))}
      </div>
    </div>
  ),
};

export const Labelled: Story = {
  args: { name: "heart", size: 24, label: "Здоровье" },
};
