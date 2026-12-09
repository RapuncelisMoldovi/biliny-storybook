import type { Meta, StoryObj } from "@storybook/react-vite";
import tokens from "../tokens/tokens.json";

const meta = {
  title: "Foundations/Color",
  parameters: {
    docs: {
      description: {
        component:
          "Every colour in the game comes from this table. Text is at least 4.5:1 on its surface, control borders at least 3:1, " +
          "dividers may be decorative. Nothing here is a suggestion: a new colour is a new token and a docs change.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const entries = Object.entries(tokens.color) as [string, { value: string; use: string; contrast: string }][];

export const Palette: Story = {
  render: () => (
    <div className="sb-col" style={{ width: "100%", gap: 4 }}>
      {entries.map(([name, token]) => (
        <div key={name} className="sb-row" style={{ flexWrap: "nowrap", gap: 16, padding: "4px 0" }}>
          <span
            style={{
              width: 48,
              height: 48,
              flex: "0 0 48px",
              borderRadius: 6,
              border: "1px solid var(--line)",
              background: `var(--${name})`,
            }}
          />
          <code style={{ width: 160 }}>--{name}</code>
          <code className="dim" style={{ width: 96 }}>
            {token.value}
          </code>
          <span className="muted" style={{ width: 120 }}>
            {token.contrast}
          </span>
          <span className="dim" style={{ fontSize: 12 }}>
            {token.use}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const TextOnSurfaces: Story = {
  name: "Text on surfaces",
  render: () => (
    <div className="sb-col" style={{ gap: 8 }}>
      {["text", "muted", "dim", "gold", "gold-bright", "blood-text", "green", "blue"].map((name) => (
        <div key={name} style={{ padding: 16, background: "var(--bg)", border: "1px solid var(--line)", borderRadius: 8 }}>
          <span style={{ color: `var(--${name})` }}>
            Съешь же ещё этих мягких французских булок — {name}
          </span>
        </div>
      ))}
    </div>
  ),
};
