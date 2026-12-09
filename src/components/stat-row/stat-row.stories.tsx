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
          "One stat with its effect, its class profile, its value and the point stepper. 44 px tall, name 88, value 28. " +
          "The row never decides what a point does — it reports an intent upward.",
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
  args: { name: "Сила", description: "+2% к урону оружием", profile: "Ратник", value: 8 },
} satisfies Meta<typeof StatRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutProfile: Story = { args: { profile: undefined } };

export const NoPointsLeft: Story = { args: { maxed: true } };

export const AllStats: Story = {
  render: () => (
    <div className="sb-col" style={{ width: 592, gap: 8 }}>
      <StatRow name="Сила" description="+2% к урону оружием" profile="Ратник" value={8} />
      <StatRow name="Ловкость" description="+1% к уклонению и криту" profile="Стрелец" value={5} />
      <StatRow name="Ум" description="+1 к силе молитв" profile="Волхв" value={5} />
      <StatRow name="Воля" description="+1 к запасу духа" profile="Пластун" value={5} />
      <StatRow name="Живучесть" description="+3 к здоровью" profile="Ратник" value={8} />
    </div>
  ),
};
