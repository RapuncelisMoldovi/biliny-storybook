import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterChip } from "./filter-chip";

const meta = {
  title: "Components/Filter chip",
  component: FilterChip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A bag category filter. It is a toggle button with `aria-pressed`, not a link; the count tells the player whether " +
          "the filter will show anything before they press it.",
      },
    },
  },
  args: { children: "Оружие", pressed: true, count: 7 },
} satisfies Meta<typeof FilterChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Active: Story = {};

export const Inactive: Story = { args: { pressed: false } };

export const AllFilters: Story = {
  render: () => (
    <div className="sb-row">
      <FilterChip pressed>Всё</FilterChip>
      <FilterChip>Оружие</FilterChip>
      <FilterChip>Броня</FilterChip>
      <FilterChip>Зелья</FilterChip>
      <FilterChip count={0}>Прочее</FilterChip>
    </div>
  ),
};
