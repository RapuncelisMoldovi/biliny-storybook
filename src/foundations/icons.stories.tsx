import type { Meta, StoryObj } from "@storybook/react-vite";
import { STAT_MARK } from "../assets/stats";
import { Icon, ICON_NAMES, type IconName } from "../components/icon/icon";

const meta = {
  title: "Foundations/Icons",
  parameters: {
    docs: {
      description: {
        component:
          "Gold and silver are the only painted icons, kept so they can move into the prototype. " +
          "Everything else on the prototype is a text mark: stats, skills, the header and the toasts.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const MARKS = ["◄", "🔊", "⚡", "⚔", "↺", "×", ...Object.values(STAT_MARK), "➜", "◆", "✹", "❖", "✦", "☾", "✚", "◍", "↩"];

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
      <div className="sb-row" style={{ gap: 16, paddingTop: 8 }}>
        <Icon name="gold" size={16} />
        <span className="muted">2</span>
        <Icon name="silver" size={16} />
        <span className="muted">50</span>
      </div>
      <p className="muted" style={{ fontSize: 12, maxWidth: 420 }}>
        64 px исходник всегда уменьшается. В прототипе кошель пока рисуется ромбом и текстом «2 зл 50 ср»; эти две
        монеты переедут туда отдельно.
      </p>
    </div>
  ),
};

export const Marks: Story = {
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <div className="sb-row" style={{ gap: 8 }}>
        {MARKS.map((mark) => (
          <span
            key={mark}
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
            {mark}
          </span>
        ))}
      </div>
      <p className="muted" style={{ fontSize: 12, maxWidth: 420 }}>
        Знаки прототипа: шапка, характеристики, умения и тосты. Это текст, не отдельный набор картинок.
      </p>
    </div>
  ),
};
