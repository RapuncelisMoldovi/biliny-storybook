import type { Meta, StoryObj } from "@storybook/react-vite";
import { RARITIES, RarityFrame, type Rarity } from "../components/rarity/rarity";

const meta = {
  title: "Foundations/Rarity",
  parameters: {
    docs: {
      description: {
        component:
          "Rarity is carried by the colour of the item frame — there is no badge, shape or gem inside it. " +
          "Bronze is ordinary, green is solid, blue is rare, purple is epic, orange is legendary, gold is divine. " +
          "The tier name stays in the accessible name and the item tooltip, so it is never colour alone. " +
          "Divine keeps that glow, and it is the only frame that moves: three sparks blink on a 6 s loop. Reduced motion leaves the glow.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Frames: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <div key={rarity} className="sb-row" style={{ gap: 16 }}>
          <RarityFrame rarity={rarity} size={56} />
          <span style={{ width: 120 }}>{RARITIES[rarity].name}</span>
          <span className="muted num" style={{ width: 64 }}>
            {RARITIES[rarity].multiplier}
          </span>
          <span className="dim" style={{ fontSize: 12 }}>
            {rarity}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const InContext: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      <p className="muted" style={{ fontSize: 12 }}>
        Одна и та же рамка в трёх размерах: слот 56, ячейка мешка 44, строка торговца — рамка строки.
      </p>
      <div className="sb-row" style={{ gap: 12 }}>
        {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
          <RarityFrame key={rarity} rarity={rarity} size={56} />
        ))}
      </div>
      <div className="sb-row" style={{ gap: 12 }}>
        {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
          <RarityFrame key={rarity} rarity={rarity} size={44} radius={6} />
        ))}
      </div>
    </div>
  ),
};

export const Labels: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 8 }}>
      <p>Цвет — визуальный сигнал; имя редкости остаётся текстом:</p>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <div key={rarity} className="sb-row" style={{ gap: 12 }}>
          <RarityFrame rarity={rarity} size={32} radius={6} label={RARITIES[rarity].name} />
          <span>
            {RARITIES[rarity].name} · {RARITIES[rarity].multiplier}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Divine: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <p className="muted" style={{ fontSize: 12, maxWidth: 420 }}>
        Девять секунд на круг: свет идёт по рамке, три пылинки поднимаются, звезда вспыхивает один раз. При
        reduced motion остаётся только золотая рамка со свечением.
      </p>
      <div className="sb-row" style={{ gap: 16 }}>
        <RarityFrame rarity="divine" size={56} />
        <RarityFrame rarity="divine" size={44} radius={6} />
        <RarityFrame rarity="divine" size={32} radius={6} />
      </div>
    </div>
  ),
};
