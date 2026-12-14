import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{at as t,k as n}from"./iframe-CHHEwPoI.js";import{n as r,t as i}from"./button-BCRsuFBB.js";import{n as a,t as o}from"./knot-divider-Cs1kHeOX.js";import{n as s,r as c}from"./map-glyphs-Cu_ieqZI.js";import"./panel-CCmz0oEG.js";import{i as l,n as u,r as d,t as f}from"./ves-DeXipcPv.js";var p;function m(){return(m=e((()=>{p=new URL(`ostrog-Ce_TEr6k.png`,import.meta.url).href})))()}var h;function g(){return(g=e((()=>{h=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAEACAIAAABK8lkwAAAD80lEQVR42u3ZsU3DUBSGUefKiiImcIGoKFIiBqBkCsZjAkpqhkhBhSiYAFEhGsr4ETvPTzL3nNaKfidFvjxnc7MfOgDyCR8BgAAAIAAACAAAAgCAAAAgAACsUT924eF+79MB+Acenw/TAlB4DQBrUfg17xEQQOc/AAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAD41W/777FrhUsArMXYl7kTAEDnERAAAgCAAAAgAAAIwGmury6avRNbtmzZsjVpK5a+gzbv2ZYtW7ZsTd1a/BHQ69tns+jZsmXLlq3Tt8LBypYtW7ZyboW02rJly1bOrZBWW7Zs2cq5FcvdQYPc2bJly5at2VvhYGXLli1bObfCwcqWLVu2cm6FtNqyZctWzq2QVlu2bNnKuRX+V7Fly5atnFv9bnu8AU8vh7FLBe8fXzNeNY8tW7Zs2fpzq/BlXufmLodds8OOLVu2bNmqshV1E9TsbduyZcuWrTO3Qlpt2bJlK+dW1LqDBrmzZcuWLVsVt8LBypYtW7ZyboWDlS1btmzl3ApptWXLlq2cWyGttmzZspVzK86MT5vc2bJly5at6lubu9uhAyCf8BEACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAAAgCAAAAgAAAIAAACAIAAALBWPxhmOcmbYbqwAAAAAElFTkSuQmCC`})))()}function _({name:e,summary:t,kind:n=`available`,reason:r,facts:a=[],action:c,art:l}){let u=(0,v.useId)(),d=n===`locked`||n===`later`,f=d?`${b[n]} ${r??``}`.trim():b[n];return(0,y.jsxs)(`aside`,{className:`panel destination-card`,"aria-labelledby":u,children:[(0,y.jsx)(`p`,{className:`destination-card__kicker`,children:`Точка пути`}),(0,y.jsx)(`h2`,{id:u,children:e}),(0,y.jsxs)(`p`,{className:`destination-card__badge destination-card__badge--${n}`,children:[n===`locked`?(0,y.jsx)(s,{}):null,n===`locked`?r:f]}),l?(0,y.jsx)(`img`,{className:`destination-card__art`,src:l,alt:``,width:512,height:256}):null,(0,y.jsx)(o,{}),(0,y.jsx)(`p`,{className:`destination-card__summary`,children:t}),a.length?(0,y.jsx)(`dl`,{className:`destination-facts`,children:a.map(e=>(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`dt`,{children:e.label}),(0,y.jsx)(`dd`,{children:e.value})]},e.label))}):null,d?(0,y.jsxs)(`p`,{className:`destination-card__reason`,children:[r,`. Выбрать другую точку можно без потери Сил.`]}):null,(0,y.jsx)(i,{wide:!0,variant:d?`default`:`gold`,disabled:d||void 0,href:d?void 0:c?.href,onClick:c?.onClick,children:d?r:c?.label})]})}var v,y,b;function x(){return(x=e((()=>{v=t(),r(),a(),c(),y=n(),b={available:`◆ Доступна для вылазки`,current:`◈ Текущая точка`,locked:``,later:`◇`}})))()}var S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{d(),m(),g(),f(),x(),S=n(),C={name:`Заброшенная весь`,summary:`Локация 1–3-го уровня. Три боя; начало вылазки стоит 5 Сил. Дым стелется над покосившимися избами, а в погребах прячется нежить.`,facts:[{label:`Переход`,value:`0 Сил`},{label:`Вылазка`,value:`3 боя · 5 Сил`}],action:{label:`К вылазке (5 Сил)`,href:`#expedition`},art:u},w={title:`Patterns/Destination card`,component:_,tags:[`autodocs`],parameters:{docs:{description:{component:`The point card beside the Заречье hex field. Four kinds match the prototype: a place open for a raid, the hero's current point, a place locked by level, and a landmark whose screen comes later. The badge carries the kind in a mark as well as in colour; a locked place shows a drawn lock. The action is the only control that enters the place.`}}},decorators:[e=>(0,S.jsx)(`div`,{style:{width:320},children:(0,S.jsx)(e,{})})],args:{...C,kind:`available`}},T={},E={args:{name:`Острог`,kind:`current`,summary:`Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя.`,facts:[{label:`Переход`,value:`0 Сил`},{label:`Лечение`,value:`Бесплатно`}],action:{label:`Войти в Острог`,href:`#ostrog`},art:p}},D={args:{name:`Курган`,kind:`locked`,reason:`Нужен 6-й уровень`,summary:`Локация 6–10-го уровня.`,facts:[],action:void 0,art:l}},O={args:{name:`Поле`,kind:`later`,reason:`Позже`,summary:`Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.`,facts:[],action:void 0,art:h}},k={render:()=>(0,S.jsxs)(`div`,{className:`sb-row`,style:{alignItems:`flex-start`,gap:16},children:[(0,S.jsx)(`div`,{style:{width:280},children:(0,S.jsx)(_,{...C})}),(0,S.jsx)(`div`,{style:{width:280},children:(0,S.jsx)(_,{name:`Острог`,kind:`current`,summary:`Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя.`,facts:[{label:`Переход`,value:`0 Сил`},{label:`Лечение`,value:`Бесплатно`}],action:{label:`Войти в Острог`}})}),(0,S.jsx)(`div`,{style:{width:280},children:(0,S.jsx)(_,{name:`Курган`,kind:`locked`,reason:`Нужен 6-й уровень`,summary:`Локация 6–10-го уровня.`})}),(0,S.jsx)(`div`,{style:{width:280},children:(0,S.jsx)(_,{name:`Поле`,kind:`later`,reason:`Позже`,summary:`Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.`})})]})},A=[`Available`,`Current`,`Locked`,`Later`,`AllKinds`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Острог",
    kind: "current",
    summary: "Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя.",
    facts: [
      { label: "Переход", value: "0 Сил" },
      { label: "Лечение", value: "Бесплатно" },
    ],
    action: { label: "Войти в Острог", href: "#ostrog" },
    art: ostrogArt,
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Курган",
    kind: "locked",
    reason: "Нужен 6-й уровень",
    summary: "Локация 6–10-го уровня.",
    facts: [],
    action: undefined,
    art: kurganArt,
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Поле",
    kind: "later",
    reason: "Позже",
    summary: "Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград.",
    facts: [],
    action: undefined,
    art: poleArt,
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row" style={{ alignItems: "flex-start", gap: 16 }}>
      <div style={{ width: 280 }}>
        <DestinationCard {...raid} />
      </div>
      <div style={{ width: 280 }}>
        <DestinationCard
          name="Острог"
          kind="current"
          summary="Безопасный город: бесплатное полное лечение, торговец, Капище и лист героя."
          facts={[
            { label: "Переход", value: "0 Сил" },
            { label: "Лечение", value: "Бесплатно" },
          ]}
          action={{ label: "Войти в Острог" }}
        />
      </div>
      <div style={{ width: 280 }}>
        <DestinationCard name="Курган" kind="locked" reason="Нужен 6-й уровень" summary="Локация 6–10-го уровня." />
      </div>
      <div style={{ width: 280 }}>
        <DestinationCard
          name="Поле"
          kind="later"
          reason="Позже"
          summary="Этот ориентир показывает будущее расширение карты. Сейчас здесь нет действий и наград."
        />
      </div>
    </div>
  ),
}`,...k.parameters?.docs?.source}}}})))()}j();export{k as AllKinds,T as Available,E as Current,O as Later,D as Locked,A as __namedExportsOrder,w as default};