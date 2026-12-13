import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatRow } from "./stat-row";

const meta = {
  title: "Components/Stat row",
  component: StatRow,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One stat with the prototype mark, its effect, its class profile, its value and the point stepper. " +
          "44 px tall, name 88, value 28. The row never decides what a point does — it reports an intent upward.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 592 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    name: "Сила",
    description: "+2% к урону за очко, Ратнику +7%",
    profile: "Ратник",
    value: 10,
    icon: "str",
    allocated: "+2",
  },
  argTypes: {
    icon: { control: "select", options: ["str", "agi", "mind", "will", "vit"] },
  },
} satisfies Meta<typeof StatRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutProfile: Story = { args: { profile: undefined } };

export const NoPointsLeft: Story = { args: { maxed: true } };

export const AllStats: Story = {
  render: () => (
    <div className="sb-col" style={{ width: 592, gap: 8 }}>
      <StatRow name="Сила" description="+2% к урону за очко, Ратнику +7%" profile="Ратник" value={10} icon="str" allocated="+2" />
      <StatRow name="Ловкость" description="крит и уклонение" profile="Стрелец, Пластун" profilePrefix={false} value={5} icon="agi" />
      <StatRow name="Разум" description="Дух и урон магии" profile="Волхв" profilePrefix={false} value={5} icon="mind" />
      <StatRow name="Воля" description="магрезист и Дух" profile="любому классу" profilePrefix={false} value={5} icon="will" />
      <StatRow
        name="Живучесть"
        description="+7 здоровья за очко"
        profile="любому классу"
        profilePrefix={false}
        value={10}
        icon="vit"
        allocated="+2"
      />
    </div>
  ),
};
