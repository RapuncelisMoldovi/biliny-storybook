import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toast } from "./toast";

const meta = {
  title: "Components/Toast",
  component: Toast,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "Cut-corner notices from the prototype. Three tones: info, good and bad.",
      },
    },
  },
  args: { children: "Журнал сказаний откроется в следующей главе.", tone: "info" },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Good: Story = { args: { tone: "good", children: "Шелом кованый надет." } };

export const Bad: Story = { args: { tone: "bad", children: "Не хватает Духа." } };

export const Tones: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 8 }}>
      <Toast>Тактильный звук включён.</Toast>
      <Toast tone="good">Продано на 40 сребреников.</Toast>
      <Toast tone="bad">Нужен 6-й уровень.</Toast>
    </div>
  ),
};
