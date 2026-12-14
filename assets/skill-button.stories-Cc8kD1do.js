import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./skills-DLrzQaXC.js";import{n as r,t as i}from"./skill-button-DUo4la1b.js";var a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),r(),a={title:`Components/Skill button`,component:i,tags:[`autodocs`],parameters:{docs:{description:{component:`A 64 px square for one combat ability. The inside is a PNG when the art exists and a labelled placeholder until then; the name and the description open in a tooltip on hover and on keyboard focus. The badge in the corner carries the cost, the cooldown or the charges. Gold marks the ultimate, blue marks a prayer; an unlocked regular skill also shows its current rank in the top-right corner.`}}},args:{id:`lunge`,name:`Выпад`,description:`Колющий удар с шагом вперёд: пробивает часть брони.`,tone:`skill`,cost:`9`,meta:`9 духа · кд 2`,glyph:`➜`,icon:n.vypad},argTypes:{tone:{control:`select`,options:[`attack`,`skill`,`ultimate`,`prayer`,`guard`,`item`,`flee`]},disabled:{control:`boolean`},open:{control:`boolean`},rank:{control:`number`}}},o={},s={name:`Tooltip open`,args:{open:!0,edge:`center`}},c={name:`Ranked — level 5`,args:{rank:2,description:`173% урона, пробитие 30%`,open:!0}},l={args:{id:`crush`,name:`Сокрушение`,description:`Обрушивает оружие на врага и оглушает его.`,tone:`ultimate`,cost:`20`,meta:`20 духа · раз за бой, с 3-го раунда`,glyph:`⚡`,icon:n.sokrushenie}},u={args:{id:`prayer1`,name:`Пряжа`,description:`Молитва Мокоши: лечит 25% здоровья.`,tone:`prayer`,cost:`8`,meta:`8 духа · кд 3`,glyph:`☾`,icon:n.pryazha}},d={args:{id:`stance`,name:`Стойка`,description:`Глухая защита: два раунда подряд входящий физический урон ниже вдвое.`,cost:`кд 2`,meta:`6 духа · кд 3`,glyph:`◆`,icon:n.stoyka,disabled:!0,open:!0}},f={name:`Placeholder without art`,args:{id:`demo`,name:`Пример`,description:`Так выглядит будущее умение без готовой картинки.`,glyph:`✦`,cost:`8`}},p=[`Default`,`TooltipOpen`,`Ranked`,`Ultimate`,`Prayer`,`Disabled`,`Placeholder`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Tooltip open",
  args: { open: true, edge: "center" },
}`,...s.parameters?.docs?.source},description:{story:`The tooltip is what a player reads before spending spirit.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Ranked — level 5",
  args: { rank: 2, description: "173% урона, пробитие 30%", open: true },
}`,...c.parameters?.docs?.source},description:{story:`Level 5 unlocks rank 2 for the regular skills and scales their description.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Placeholder without art",
  args: { id: "demo", name: "Пример", description: "Так выглядит будущее умение без готовой картинки.", glyph: "✦", cost: "8" },
}`,...f.parameters?.docs?.source},description:{story:`A skill without a painted PNG yet keeps the labelled placeholder and its glyph.`,...f.parameters?.docs?.description}}}})))()}m();export{o as Default,d as Disabled,f as Placeholder,u as Prayer,c as Ranked,s as TooltipOpen,l as Ultimate,p as __namedExportsOrder,a as default};