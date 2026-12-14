import type { Meta, StoryObj } from "@storybook/react-vite";
import { SKILL_ART } from "../../assets/skills";
import { SkillButton } from "./skill-button";

const meta = {
  title: "Components/Skill button",
  component: SkillButton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A 64 px square for one combat ability. The inside is a PNG when the art exists and a labelled placeholder " +
          "until then; the name and the description open in a tooltip on hover and on keyboard focus. The badge in the " +
          "corner carries the cost, the cooldown or the charges. Gold marks the ultimate, blue marks a prayer; " +
          "an unlocked regular skill also shows its current rank in the top-right corner.",
      },
    },
  },
  args: {
    id: "lunge",
    name: "Выпад",
    description: "Колющий удар с шагом вперёд: пробивает часть брони.",
    tone: "skill",
    cost: "9",
    meta: "9 духа · кд 2",
    glyph: "➜",
    icon: SKILL_ART.vypad,
  },
  argTypes: {
    tone: { control: "select", options: ["attack", "skill", "ultimate", "prayer", "guard", "item", "flee"] },
    disabled: { control: "boolean" },
    open: { control: "boolean" },
    rank: { control: "number" },
  },
} satisfies Meta<typeof SkillButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The tooltip is what a player reads before spending spirit. */
export const TooltipOpen: Story = {
  name: "Tooltip open",
  args: { open: true, edge: "center" },
};

/** Level 5 unlocks rank 2 for the regular skills and scales their description. */
export const Ranked: Story = {
  name: "Ranked — level 5",
  args: { rank: 2, description: "173% урона, пробитие 30%", open: true },
};

export const Ultimate: Story = {
  args: {
    id: "crush",
    name: "Сокрушение",
    description: "Обрушивает оружие на врага и оглушает его.",
    tone: "ultimate",
    cost: "20",
    meta: "20 духа · раз за бой, с 3-го раунда",
    glyph: "⚡",
    icon: SKILL_ART.sokrushenie,
  },
};

export const Prayer: Story = {
  args: {
    id: "prayer1",
    name: "Пряжа",
    description: "Молитва Мокоши: лечит 25% здоровья.",
    tone: "prayer",
    cost: "8",
    meta: "8 духа · кд 3",
    glyph: "☾",
    icon: SKILL_ART.pryazha,
  },
};

export const Disabled: Story = {
  args: {
    id: "stance",
    name: "Стойка",
    description: "Глухая защита: два раунда подряд входящий физический урон ниже вдвое.",
    cost: "кд 2",
    meta: "6 духа · кд 3",
    glyph: "◆",
    icon: SKILL_ART.stoyka,
    disabled: true,
    open: true,
  },
};

/** A skill without a painted PNG yet keeps the labelled placeholder and its glyph. */
export const Placeholder: Story = {
  name: "Placeholder without art",
  args: { id: "demo", name: "Пример", description: "Так выглядит будущее умение без готовой картинки.", glyph: "✦", cost: "8" },
};
