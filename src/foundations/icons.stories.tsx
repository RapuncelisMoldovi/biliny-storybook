import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { STAT_MARK } from "../assets/stats";
import { Icon, ICON_NAMES, type IconName } from "../components/icon/icon";

const meta = {
  title: "Foundations/Icons",
  parameters: {
    docs: {
      description: {
        component:
          "Every mark from the three prototype screens, plus the painted gold and silver coins in the purse. " +
          "The coins are 64 px sources shown small. The other marks are the same text the prototype prints.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const GROUPS: { title: string; marks: string[] }[] = [
  { title: "Шапка", marks: ["◄", "🔊", "🔇", "⚡", "⚔", "×"] },
  { title: "Тосты", marks: ["i", "✓", "!"] },
  { title: "Меню карты", marks: ["🧭", "🛡️", "⚔️", "📜", "⚖️", "🔥"] },
  { title: "Точки карты", marks: ["🏰", "🏚️", "🌲", "💀", "🕯️", "⚔️"] },
  { title: "Легенда", marks: ["◈", "◆", "◇"] },
  { title: "Герой", marks: ["⚖️", "✓", ...Object.values(STAT_MARK), "⚡", "☾", "►", "↺"] },
  { title: "Умения", marks: ["⚔", "➜", "◆", "✹", "❖", "⚡", "✦", "☾", "✚", "◍", "↩"] },
];

function Mark({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 32,
        height: 32,
        border: "1px solid var(--line)",
        fontSize: 16,
        color: "var(--gold-bright)",
      }}
    >
      {children}
    </span>
  );
}

export const Painted: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <div className="sb-row" style={{ gap: 32 }}>
        {(Object.keys(ICON_NAMES) as IconName[]).map((name) => (
          <div key={name} className="sb-col" style={{ alignItems: "center", gap: 8 }}>
            <Icon name={name} size={32} />
            <span className="muted" style={{ fontSize: 12 }}>
              {ICON_NAMES[name]}
            </span>
            <code className="dim" style={{ fontSize: 12 }}>
              {name}
            </code>
          </div>
        ))}
      </div>
      <div className="sb-row" style={{ gap: 8, alignItems: "center" }}>
        <Icon name="gold" size={16} />
        <b className="num">2</b>
        <span className="muted">зл</span>
        <Icon name="silver" size={16} />
        <b className="num">50</b>
        <span className="muted">ср</span>
      </div>
      <p className="muted" style={{ fontSize: 12, maxWidth: 480 }}>
        Те же два файла, что в шапке прототипа: 16 px рядом с числом. Исходник 64 px не растягивается.
      </p>
    </div>
  ),
};

export const Marks: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      {GROUPS.map((group) => (
        <div key={group.title} className="sb-col" style={{ gap: 8 }}>
          <span className="cap">{group.title}</span>
          <div className="sb-row" style={{ gap: 8 }}>
            {group.marks.map((mark, index) => (
              <Mark key={`${group.title}-${index}`}>{mark}</Mark>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};
