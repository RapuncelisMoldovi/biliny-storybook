import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./gold-DRrI1Vtz.js";import{n as r,t as i}from"./skill-button-DmnaJEqB.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{t(),r(),a={title:`Components/Skill button`,component:i,tags:[`autodocs`],parameters:{docs:{description:{component:`A 64 px square for one combat ability. The inside is a PNG when the art exists and a labelled placeholder until then; the name and the description open in a tooltip on hover and on keyboard focus. The badge in the corner carries the cost, the cooldown or the charges. Gold marks the ultimate, blue marks a prayer.`}}},args:{id:`lunge`,name:`Выпад`,description:`Колющий удар с шагом вперёд: пробивает часть брони.`,tone:`skill`,cost:`9`,meta:`9 духа · кд 2`,glyph:`➜`},argTypes:{tone:{control:`select`,options:[`attack`,`skill`,`ultimate`,`prayer`,`guard`,`item`,`flee`]},disabled:{control:`boolean`},open:{control:`boolean`}}},o={},s={name:`Tooltip open`,args:{open:!0,edge:`center`}},c={args:{id:`crush`,name:`Сокрушение`,description:`Обрушивает оружие на врага и оглушает его.`,tone:`ultimate`,cost:`20`,meta:`20 духа · раз за бой, с 3-го раунда`,glyph:`⚡`}},l={args:{id:`prayer1`,name:`Пряжа`,description:`Молитва Мокоши: лечит 25% здоровья.`,tone:`prayer`,cost:`8`,meta:`8 духа · кд 3`,glyph:`☾`}},u={args:{id:`stance`,name:`Стойка`,description:`Глухая защита: два раунда подряд входящий физический урон ниже вдвое.`,cost:`кд 2`,meta:`6 духа · кд 3`,glyph:`◆`,disabled:!0,open:!0}},d={args:{id:`demo`,name:`Пример PNG`,description:`Так выглядит настоящая картинка умения.`,icon:n,cost:`8`}},f=[`Default`,`TooltipOpen`,`Ultimate`,`Prayer`,`Disabled`,`WithImage`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Tooltip open",
  args: { open: true, edge: "center" },
}`,...s.parameters?.docs?.source},description:{story:`The tooltip is what a player reads before spending spirit.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    id: "crush",
    name: "Сокрушение",
    description: "Обрушивает оружие на врага и оглушает его.",
    tone: "ultimate",
    cost: "20",
    meta: "20 духа · раз за бой, с 3-го раунда",
    glyph: "⚡",
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    id: "prayer1",
    name: "Пряжа",
    description: "Молитва Мокоши: лечит 25% здоровья.",
    tone: "prayer",
    cost: "8",
    meta: "8 духа · кд 3",
    glyph: "☾",
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    id: "stance",
    name: "Стойка",
    description: "Глухая защита: два раунда подряд входящий физический урон ниже вдвое.",
    cost: "кд 2",
    meta: "6 духа · кд 3",
    glyph: "◆",
    disabled: true,
    open: true,
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { id: "demo", name: "Пример PNG", description: "Так выглядит настоящая картинка умения.", icon: goldIcon, cost: "8" },
}`,...d.parameters?.docs?.source},description:{story:"The slot is already a picture slot: drop a PNG into `icon` and the placeholder goes away.",...d.parameters?.docs?.description}}}})))()}p();export{o as Default,u as Disabled,l as Prayer,s as TooltipOpen,c as Ultimate,d as WithImage,f as __namedExportsOrder,a as default};