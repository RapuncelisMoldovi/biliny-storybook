import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-ByDJtsuO.js";import{n,t as r}from"./bag-cell-DWUzjSHX.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{n(),i=t(),a={title:`Components/Bag cell`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`44 px bag cell, 8 px gutter, 14 columns. A filled cell carries a category dot, the rarity marker and the item name in its accessible name; an empty cell is still a focusable 44 px target.`}}},args:{label:`Меч железный`,filled:!0,rarity:`common`,category:`weapon`,glyph:`⚔`}},o={},s={args:{label:`Пустая ячейка`,filled:!1}},c={render:()=>(0,i.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(14, 44px)`,gap:8},children:Array.from({length:42},(e,t)=>(0,i.jsx)(r,{label:`Ячейка ${t+1}`},t))})},l={render:()=>(0,i.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(14, 44px)`,gap:8},children:Array.from({length:28},(e,t)=>(0,i.jsx)(r,{label:t<5?`Предмет ${t+1}`:`Пустая ячейка`,filled:t<5,glyph:`◆`},t))})},u=[`Filled`,`Empty`,`Grid`,`Sparse`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { label: "Пустая ячейка", filled: false } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 44px)", gap: 8 }}>
      {Array.from({ length: 42 }, (_, index) => (
        <BagCell key={index} label={\`Ячейка \${index + 1}\`} />
      ))}
    </div>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 44px)", gap: 8 }}>
      {Array.from({ length: 28 }, (_, index) => (
        <BagCell key={index} label={index < 5 ? \`Предмет \${index + 1}\` : "Пустая ячейка"} filled={index < 5} glyph="◆" />
      ))}
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{s as Empty,o as Filled,c as Grid,l as Sparse,u as __namedExportsOrder,a as default};