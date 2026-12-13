import type { Meta, StoryObj } from "@storybook/react-vite";
import { LogLine } from "./log-line";

const meta = {
  title: "Components/Log line",
  component: LogLine,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A combat log line. The log explains every number that moved, so damage and healing are bold inside the line and " +
          "the tone only reinforces the meaning the words already carry.",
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
  args: { round: 1, children: <>Атака — <b className="num">15</b>. Упырь <span className="num">65</span>. Укус — 6; у тебя <span className="num">134</span>.</> },
} satisfies Meta<typeof LogLine>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const DamageTaken: Story = {
  args: { round: 3, tone: "bad", children: <>Атака — 15. Упырь <span className="num">27</span>. Вцепиться — 6 и <b className="num">кровотечение на 3 раунда</b>; у тебя <span className="num">122</span>.</> },
};

export const Prayer: Story = {
  args: { round: 2, tone: "prayer", children: <>Пряжа Мокоши — исцелено <b className="num">+35</b> здоровья. Укус — 6; у тебя <span className="num">129</span>.</> },
};

export const Advice: Story = {
  args: { round: undefined, tone: "neutral", children: <>Упырь готовит «Укус». Выбери «Выпад» для пробития брони, «Пряжу» Мокоши или «Зелье».</> },
};

export const Log: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 8 }}>
      <LogLine round={1}>Атака — <b className="num">15</b>. Упырь <span className="num">65</span>. Укус — 6; у тебя <span className="num">134</span>.</LogLine>
      <LogLine round={2}>Выпад — <b className="num">23</b>. Упырь <span className="num">42</span>. Укус — 6; у тебя <span className="num">128</span>. Дух 21.</LogLine>
      <LogLine round={3} tone="bad">Атака — 15. Упырь <span className="num">27</span>. Вцепиться — 6 и <b className="num">кровотечение на 3 раунда</b>; у тебя <span className="num">122</span>.</LogLine>
      <LogLine round={4}>Атака — <b className="num">15</b>. Упырь <span className="num">12</span>. Укус — 6 и кровотечение — 2; у тебя <span className="num">114</span>.</LogLine>
    </div>
  ),
};
