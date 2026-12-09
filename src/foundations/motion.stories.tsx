import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Motion",
  parameters: {
    docs: {
      description: {
        component:
          "Motion serves mood, never gameplay. Hover is 120 ms, press is 80 ms, both on cubic-bezier(.2,0,0,1). " +
          "Every transition has a reduced-motion path; the toolbar switch proves it without a reboot.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const box = (label: string, duration: number) => (
  <div key={label} className="sb-row" style={{ gap: 16 }}>
    <span className="muted" style={{ width: 160, fontSize: 12 }}>
      {label} · {duration} ms
    </span>
    <span
      className="motion-demo"
      style={{ transitionDuration: `${duration}ms`, transitionTimingFunction: "var(--ease)" }}
    >
      Наведи
    </span>
  </div>
);

export const Durations: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      {box("Наведение", 120)}
      {box("Нажатие", 80)}
      <style>{`
        .motion-demo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 160px;
          height: 44px;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: var(--panel-2);
          transition-property: background-color, border-color;
        }
        .motion-demo:hover { background: var(--hover); border-color: var(--hover-border); }
      `}</style>
    </div>
  ),
};

export const ReducedMotion: Story = {
  render: () => (
    <div className="sb-root" data-motion="reduced">
      <div className="sb-col" style={{ gap: 8 }}>
        <p>В этом режиме все переходы и анимации выключены.</p>
        <p className="dim" style={{ fontSize: 12 }}>
          Проверь переключателем «Motion» в панели инструментов: кнопки, тултипы и журнал должны остаться читаемыми.
        </p>
      </div>
    </div>
  ),
};
