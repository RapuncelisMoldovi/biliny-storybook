import type { Meta, StoryObj } from "@storybook/react-vite";
import { HEX_ART } from "../../assets/map";
import { HEX, MapNode } from "./map-node";

/** One cell with room for the plate that hangs under it. */
function Slot({ children }: { children: React.ReactNode }) {
  return <div style={{ position: "relative", width: HEX.w, height: HEX.h + 40, flex: "none" }}>{children}</div>;
}

const meta = {
  title: "Components/Map node",
  component: MapNode,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "One destination of the Заречье hex field: a pointy-top cell carrying its own full-colour picture, masked to the hexagon in CSS, with the name on a plate under it. States match the prototype: open, current (where the hero stands), selected, locked and later. The current cell wears one warm ring that breathes; the selected cell a second light ring with an outer row of dashes, so the choice is never colour alone. The two can sit on one cell. Locked and later cells keep a dashed ring, a drawn lock or diamond, and a dimmed picture; they stay focusable and name the reason.",
      },
    },
  },
  decorators: [
    // One cell per slot; a story that lays out cells itself opts out with `slot: false`.
    (Story, context) => (context.parameters.slot === false ? <Story /> : (
      <Slot>
        <Story />
      </Slot>
    )),
  ],
  args: { name: "Заброшенная весь", art: HEX_ART.ves, state: "idle" },
} satisfies Meta<typeof MapNode>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {};

export const Current: Story = { args: { name: "Острог", art: HEX_ART.ostrog, sub: "ты здесь", state: "current" } };

export const Selected: Story = { args: { state: "selected" } };

export const CurrentSelected: Story = {
  args: { name: "Острог", art: HEX_ART.ostrog, sub: "ты здесь", state: "current", selected: true },
};

export const Locked: Story = {
  args: { name: "Курган", art: HEX_ART.kurgan, sub: "6-й уровень", spoken: "нужен 6-й уровень", state: "locked" },
};

export const Later: Story = { args: { name: "Часовня", art: HEX_ART.chasovnya, sub: "позже", state: "later" } };

export const Hovered: Story = { args: { name: "Тихий бор", art: HEX_ART.bor, raised: true } };

export const AllStates: Story = {
  parameters: { slot: false },
  render: () => (
    <div className="sb-row" style={{ alignItems: "flex-start", gap: 48 }}>
      <Slot>
        <MapNode name="Тихий бор" art={HEX_ART.bor} />
      </Slot>
      <Slot>
        <MapNode name="Острог" art={HEX_ART.ostrog} sub="ты здесь" state="current" />
      </Slot>
      <Slot>
        <MapNode name="Заброшенная весь" art={HEX_ART.ves} state="selected" />
      </Slot>
      <Slot>
        <MapNode name="Острог" art={HEX_ART.ostrog} sub="ты здесь" state="current" selected />
      </Slot>
      <Slot>
        <MapNode name="Курган" art={HEX_ART.kurgan} sub="6-й уровень" spoken="нужен 6-й уровень" state="locked" />
      </Slot>
      <Slot>
        <MapNode name="Часовня" art={HEX_ART.chasovnya} sub="позже" state="later" />
      </Slot>
      <Slot>
        <MapNode name="Поле" art={HEX_ART.pole} sub="позже" state="later" />
      </Slot>
    </div>
  ),
};
