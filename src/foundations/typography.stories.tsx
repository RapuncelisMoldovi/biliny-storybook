import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Foundations/Typography",
  parameters: {
    docs: {
      description: {
        component:
          "Three families and seven sizes. Georgia carries names and values, Arial carries controls and body, Consolas carries " +
          "the log. Nothing is below 12 px; numbers are tabular everywhere a value can change.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <div>
        <p className="cap">Имя экрана · Georgia 26–28 / 700</p>
        <p style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 700 }}>Заброшенная весь</p>
      </div>
      <div>
        <p className="cap">Заголовок блока · Georgia 14 / 700</p>
        <p style={{ fontFamily: "var(--serif)", fontSize: 14, fontWeight: 700, letterSpacing: "0.06em", color: "var(--gold-bright)" }}>
          ХАРАКТЕРИСТИКИ
        </p>
      </div>
      <div>
        <p className="cap">Основной текст · Arial 14 / 400</p>
        <p>Упырь вцепился — кровотечение. Следующий раунд он отдыхает.</p>
      </div>
      <div>
        <p className="cap">Значение · Georgia 16 / 700</p>
        <p style={{ fontFamily: "var(--serif)", fontSize: 16, fontWeight: 700 }}>38 / 80</p>
      </div>
      <div>
        <p className="cap">Второстепенное · Arial 12 / 400</p>
        <p className="muted">ур. 2 · нежить · привычка: вцепиться</p>
      </div>
      <div>
        <p className="cap">Журнал · Consolas 12 / 400</p>
        <p style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--muted)" }}>Р3 · Упырь вцепился — кровотечение.</p>
      </div>
    </div>
  ),
};

export const Numbers: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 4 }}>
      <p className="muted">Табличные цифры не дёргаются, когда значение меняется:</p>
      <div className="sb-row" style={{ gap: 24 }}>
        <span className="num" style={{ fontFamily: "var(--serif)", fontSize: 16 }}>
          1 111 / 1 130
        </span>
        <span style={{ fontFamily: "var(--serif)", fontSize: 16 }}>1 111 / 1 130</span>
      </div>
    </div>
  ),
};

export const CaseRules: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 8 }}>
      <p>Подписи и кнопки — строчными: «Меч железный», «Идти · 1 сила».</p>
      <p className="cap">Капс — только для рубрик: «МЕШОК», «ХАРАКТЕРИСТИКИ», «ПРОИЗВОДНЫЕ».</p>
      <p className="dim">Трекинг 0 для строчных; до .06em только на капсе.</p>
    </div>
  ),
};
