import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel } from "./panel";

const meta = {
  title: "Components/Panel",
  component: Panel,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: "The forged surface. A gold-iron edge, a rivet in each corner, and no radius. Content owns its own padding." },
    },
  },
  args: { children: "Содержимое панели", label: "Панель" },
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (args) => <div style={{ width: 320 }}><Panel {...args} /></div> };

export const Padded: Story = {
  args: { className: "panel--padded" },
  render: (args) => <div style={{ width: 320 }}><Panel {...args} /></div>,
};

export const Nested: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Panel className="panel--padded" label="Внешняя">
        <p className="cap">Журнал</p>
        <Panel className="panel--padded" label="Внутренняя">
          <span className="muted">Вложенная панель не меняет границу</span>
        </Panel>
      </Panel>
    </div>
  ),
};
