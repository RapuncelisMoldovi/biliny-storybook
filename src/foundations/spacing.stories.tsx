import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Spacing",
  parameters: {
    docs: {
      description: {
        component:
          "A 4 px base grid. Every padding, margin, gap and offset is a multiple of 4; the toolbar switch overlays the grid " +
          "so a review can see the leak immediately. A value that is not a multiple of 4 is a bug, not a nuance.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const SCALE = [4, 8, 12, 16, 20, 24, 32];

export const Scale: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 8 }}>
      {SCALE.map((step) => (
        <div key={step} className="sb-row" style={{ gap: 16 }}>
          <code style={{ width: 48 }}>{step}</code>
          <span style={{ width: step, height: 24, background: "var(--gold)", borderRadius: 2 }} />
          <span className="muted" style={{ fontSize: 12 }}>
            {step === 4 && "иконка и подпись, бейдж"}
            {step === 8 && "строки, ячейки, панели инструментов"}
            {step === 12 && "внутри блока, под заголовком"}
            {step === 16 && "между блоками в колонке"}
            {step === 20 && "отступ контейнера"}
            {step === 24 && "край экрана, вокруг разделителя"}
            {step === 32 && "заголовок экрана, прижатый к краю"}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const GridOverlay: Story = {
  render: () => (
    <div className="sb-root" data-grid="on" style={{ width: 480 }}>
      <div className="panel panel--padded" style={{ margin: 24 }}>
        <p className="cap">Включи «4 px grid» в панели инструментов</p>
        <p className="muted" style={{ marginTop: 8, fontSize: 12 }}>
          Красная сетка показывает шаг. Всё, что не попадает на линии, — ошибка раскладки.
        </p>
      </div>
    </div>
  ),
};
