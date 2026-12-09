import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Icons",
  parameters: {
    docs: {
      description: {
        component:
          "Icons are 16 px glyphs in the current text colour, drawn on the same 16 px box, with an 8 px gap to the label. " +
          "An icon-only control needs an accessible name; a decorative icon is hidden from the tree.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const GLYPHS = ["⚔", "✦", "←", "▲", "▣", "✋", "◈", "⚡", "♥", "◤", "Ⅱ", "▽"];

export const Set: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <div className="sb-row" style={{ gap: 16 }}>
        {GLYPHS.map((glyph) => (
          <span
            key={glyph}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              border: "1px solid var(--line)",
              borderRadius: 8,
              fontSize: 18,
              color: "var(--gold-bright)",
            }}
          >
            {glyph}
          </span>
        ))}
      </div>
      <p className="muted" style={{ fontSize: 12 }}>
        Глифы — временная замена набору иконок. Постоянный набор рисуется на сетке 16×16, штрих 1.5, цвет currentColor.
      </p>
    </div>
  ),
};
