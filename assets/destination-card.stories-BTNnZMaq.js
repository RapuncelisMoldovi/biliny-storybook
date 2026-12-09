import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-DSxqeJkb.js";import{n,t as r}from"./destination-card-B8c7KIoF.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{n(),i=t(),a={title:`Patterns/Destination card`,component:r,tags:[`autodocs`],parameters:{layout:`fullscreen`,docs:{description:{component:`The 280 px right column of the free map. It names the selected destination, states what it costs and carries the one action that confirms it: travel is free, a three-fight run costs 5 «Силы». A locked destination keeps its label, names the level it needs and disables the action instead of hiding it.`}}},decorators:[e=>(0,i.jsx)(`div`,{style:{display:`flex`,minHeight:520},children:(0,i.jsx)(e,{})})],args:{name:`Заброшенная весь`,summary:`Локация 1–3-го уровня. Три боя; начало вылазки стоит 5 Сил.`,facts:[{label:`Переход`,value:`0 Сил`},{label:`Вылазка`,value:`3 боя · 5 Сил`}],action:{label:`К вылазке`,href:`#expedition`},hint:`Выбор не перемещает героя. Подтверди действие, когда будешь готов.`}},o={},s={args:{name:`Острог`,summary:`Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя.`,status:{text:`◎ Текущая точка`},facts:[{label:`Переход`,value:`0 Сил`},{label:`Лечение`,value:`Бесплатно`}],action:{label:`Войти в Острог`,href:`#ostrog`}}},c={args:{name:`Курган`,summary:`Локация 6–10-го уровня.`,status:{text:`Нужен 6-й уровень. Выбрать другую точку можно без потери Сил.`,tone:`muted`},facts:[],action:{label:`Нужен 6-й уровень`,disabled:!0}}},l={args:{name:`Поле`,summary:`Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.`,status:{text:`Экран позже. Выбрать другую точку можно без потери Сил.`,tone:`muted`},facts:[],action:{label:`Экран позже`,disabled:!0}}},u=[`Available`,`Current`,`Locked`,`FutureLandmark`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Острог",
    summary: "Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя.",
    status: { text: "◎ Текущая точка" },
    facts: [
      { label: "Переход", value: "0 Сил" },
      { label: "Лечение", value: "Бесплатно" },
    ],
    action: { label: "Войти в Острог", href: "#ostrog" },
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Курган",
    summary: "Локация 6–10-го уровня.",
    status: { text: "Нужен 6-й уровень. Выбрать другую точку можно без потери Сил.", tone: "muted" },
    facts: [],
    action: { label: "Нужен 6-й уровень", disabled: true },
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Поле",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    status: { text: "Экран позже. Выбрать другую точку можно без потери Сил.", tone: "muted" },
    facts: [],
    action: { label: "Экран позже", disabled: true },
  },
}`,...l.parameters?.docs?.source}}}})))()}d();export{o as Available,s as Current,l as FutureLandmark,c as Locked,u as __namedExportsOrder,a as default};