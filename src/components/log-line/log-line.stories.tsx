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
  args: { round: 1, children: <>Упырь укусил — <b className="num">6</b>. У тебя <span className="num">104</span>.</> },
} satisfies Meta<typeof LogLine>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const DamageTaken: Story = {
  args: { round: 3, tone: "bad", children: <>Упырь вцепился — кровотечение.</> },
};

export const Prayer: Story = {
  args: { round: 2, tone: "prayer", children: <>Пряжа спутала удар. Упырь промахнулся.</> },
};

export const Advice: Story = {
  args: { round: undefined, tone: "neutral", children: <>После Вцепиться враг отдыхает раунд — бей уязвимым умением.</> },
};

export const Log: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 8 }}>
      <LogLine round={1}>Упырь укусил — <b className="num">6</b>. У тебя <span className="num">104</span>.</LogLine>
      <LogLine round={2}>Ты бьёшь Выпадом — <b className="num">18</b>. Упырь <span className="num">62</span>.</LogLine>
      <LogLine round={3} tone="bad">Упырь вцепился — кровотечение.</LogLine>
      <LogLine round={4}>Ты бьёшь Выпадом — <b className="num">24</b>. Упырь <span className="num">38</span>.</LogLine>
    </div>
  ),
};
