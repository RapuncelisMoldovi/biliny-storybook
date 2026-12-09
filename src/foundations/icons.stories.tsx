import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon, ICON_NAMES, type IconName } from "../components/icon/icon";

const meta = {
  title: "Foundations/Icons",
  parameters: {
    docs: {
      description: {
        component:
          "Three painted icons carry the purse and health: gold, silver and a heart. They are 64 px sources shown at " +
          "16 px beside a bar or a price, never stretched. Everything else is still a glyph on a 16 px box in the " +
          "current text colour; an icon-only control needs an accessible name, and a decorative icon is hidden from the tree.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const GLYPHS = ["⚔", "✦", "←", "▲", "▣", "✋", "◈", "⚡", "♥", "◤", "Ⅱ", "▽"];

export const Painted: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <div className="sb-row" style={{ gap: 32 }}>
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
      <div className="sb-row" style={{ gap: 16, paddingTop: 8 }}>
        <Icon name="heart" size={16} />
        <span className="muted">Здоровье</span>
        <Icon name="gold" size={16} />
        <span className="muted">2</span>
        <Icon name="silver" size={16} />
        <span className="muted">50</span>
      </div>
      <p className="muted" style={{ fontSize: 12, maxWidth: 420 }}>
        16 px рядом со шкалой и ценой; 64 px исходник всегда уменьшается, не растягивается. Иконка декоративная,
        если рядом уже есть подпись или число.
      </p>
    </div>
  ),
};

export const GlyphFallback: Story = {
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
        Глифы — временная замена остальному набору. Постоянные иконки рисуются на сетке 16×16, штрих 1.5, цвет currentColor.
      </p>
    </div>
  ),
};
