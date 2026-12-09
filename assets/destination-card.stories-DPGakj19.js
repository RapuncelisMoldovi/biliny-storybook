import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-CBAxYM10.js";import{n,t as r}from"./button-pOYQ7XRf.js";function i({name:e,summary:t,status:n,facts:i=[],action:o,hint:s}){return(0,a.jsxs)(`aside`,{className:`destination-card`,"aria-labelledby":`destination-title`,children:[(0,a.jsx)(`div`,{className:`cap`,children:`Точка пути`}),(0,a.jsx)(`h2`,{id:`destination-title`,children:e}),(0,a.jsxs)(`div`,{className:`destination-card__body`,children:[(0,a.jsx)(`p`,{children:t}),n?(0,a.jsx)(`p`,{className:n.tone===`muted`?`status-note status-note--muted`:`status-note`,children:n.text}):null,i.length?(0,a.jsx)(`dl`,{className:`destination-facts`,children:i.map(e=>(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`dt`,{children:e.label}),(0,a.jsx)(`dd`,{children:e.value})]},e.label))}):null,(0,a.jsx)(r,{size:`lg`,variant:`primary`,wide:!0,href:o.disabled?void 0:o.href,disabled:o.disabled,onClick:o.onClick,children:o.label})]}),s?(0,a.jsx)(`p`,{className:`destination-card__hint`,children:s}):null]})}var a;function o(){return(o=e((()=>{n(),a=t()})))()}var s,c,l,u,d,f,p;function m(){return(m=e((()=>{o(),s=t(),c={title:`Patterns/Destination card`,component:i,tags:[`autodocs`],parameters:{layout:`fullscreen`,docs:{description:{component:`The 280 px right column of the free map. It names the selected destination, states what it costs and carries the one action that confirms it: travel is free, a three-fight run costs 5 «Силы». A locked destination keeps its label, names the level it needs and disables the action instead of hiding it.`}}},decorators:[e=>(0,s.jsx)(`div`,{style:{display:`flex`,minHeight:520},children:(0,s.jsx)(e,{})})],args:{name:`Заброшенная весь`,summary:`Локация 1–3-го уровня. Три боя; начало вылазки стоит 5 Сил.`,facts:[{label:`Переход`,value:`0 Сил`},{label:`Вылазка`,value:`3 боя · 5 Сил`}],action:{label:`К вылазке`,href:`#expedition`},hint:`Выбор не перемещает героя. Подтверди действие, когда будешь готов.`}},l={},u={args:{name:`Острог`,summary:`Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя.`,status:{text:`◎ Текущая точка`},facts:[{label:`Переход`,value:`0 Сил`},{label:`Лечение`,value:`Бесплатно`}],action:{label:`Войти в Острог`,href:`#ostrog`}}},d={args:{name:`Курган`,summary:`Локация 6–10-го уровня.`,status:{text:`Нужен 6-й уровень. Выбрать другую точку можно без потери Сил.`,tone:`muted`},facts:[],action:{label:`Нужен 6-й уровень`,disabled:!0}}},f={args:{name:`Поле`,summary:`Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.`,status:{text:`Экран позже. Выбрать другую точку можно без потери Сил.`,tone:`muted`},facts:[],action:{label:`Экран позже`,disabled:!0}}},p=[`Available`,`Current`,`Locked`,`FutureLandmark`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Курган",
    summary: "Локация 6–10-го уровня.",
    status: { text: "Нужен 6-й уровень. Выбрать другую точку можно без потери Сил.", tone: "muted" },
    facts: [],
    action: { label: "Нужен 6-й уровень", disabled: true },
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Поле",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    status: { text: "Экран позже. Выбрать другую точку можно без потери Сил.", tone: "muted" },
    facts: [],
    action: { label: "Экран позже", disabled: true },
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{l as Available,u as Current,f as FutureLandmark,d as Locked,p as __namedExportsOrder,c as default};