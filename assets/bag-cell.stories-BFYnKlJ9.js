import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-CBAxYM10.js";import{n,t as r}from"./bag-cell-D96aJNhd.js";var i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i=t(),a=[{name:`Меч железный`,art:`weapon`,rarity:`common`},{name:`Топор тяжёлый`,art:`weapon`,rarity:`solid`},{name:`Кинжал`,art:`weapon`,rarity:`common`},{name:`Рубаха льняная`,art:`chest`,rarity:`common`},{name:`Стёганый доспех`,art:`chest`,rarity:`solid`},{name:`Шлем`,art:`helm`,rarity:`common`},{name:`Ноговицы`,art:`legs`,rarity:`common`},{name:`Рукавицы`,art:`gloves`,rarity:`common`},{name:`Сапоги`,art:`boots`,rarity:`common`},{name:`Пояс`,art:`belt`,rarity:`common`},{name:`Кольцо`,art:`ring`,rarity:`common`},{name:`Оберег`,art:`amulet`,rarity:`common`},{name:`Зелье здоровья`,art:`charm`,rarity:`common`},{name:`Настой духа`,art:`charm`,rarity:`common`},{name:`Кольчужные поножи`,art:`legs`,rarity:`rare`},{name:`Шелом кованый`,art:`helm`,rarity:`epic`},{name:`Оберег-клык`,art:`charm`,rarity:`legendary`},{name:`Меч зари`,art:`weapon`,rarity:`divine`}],o={title:`Components/Bag cell`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`44 px bag cell, 8 px gutter, 14 columns. A filled cell carries a 2 px rarity frame and a 32 px item image; an empty cell is still a focusable 44 px target with a 1 px muted frame. Recommended adds the gold ring and the word «рекомендуется» to the accessible name. Colour is never the only rarity signal: the name carries the word.`}}},args:{label:`Меч зари`,filled:!0,rarity:`divine`,art:`weapon`},argTypes:{rarity:{control:`select`,options:[`common`,`solid`,`rare`,`epic`,`legendary`,`divine`]},art:{control:`select`,options:[`weapon`,`chest`,`helm`,`legs`,`gloves`,`boots`,`belt`,`ring`,`amulet`,`charm`]},filled:{control:`boolean`},recommended:{control:`boolean`}}},s={},c={args:{label:`Пустая ячейка`,filled:!1}},l={args:{label:`Меч зари`,filled:!0,rarity:`divine`,art:`weapon`,recommended:!0}},u={name:`Every rarity`,render:()=>(0,i.jsx)(`div`,{className:`sb-row`,style:{gap:8},children:[`common`,`solid`,`rare`,`epic`,`legendary`,`divine`].map(e=>(0,i.jsx)(r,{label:`Предмет · ${e}`,filled:!0,rarity:e,art:`weapon`},e))})},d={render:()=>(0,i.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(14, 44px)`,gap:8},children:Array.from({length:42},(e,t)=>(0,i.jsx)(r,{label:`Ячейка ${t+1}`},t))})},f={render:()=>(0,i.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(14, 44px)`,gap:8},children:Array.from({length:42},(e,t)=>{let n=a[t];return n?(0,i.jsx)(r,{label:n.name,filled:!0,rarity:n.rarity,art:n.art},t):(0,i.jsx)(r,{label:`Пустая ячейка`},t)})})},p=[`Filled`,`Empty`,`Recommended`,`Rarities`,`Grid`,`Sparse`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { label: "Пустая ячейка", filled: false } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { label: "Меч зари", filled: true, rarity: "divine", art: "weapon", recommended: true },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Every rarity",
  render: () => (
    <div className="sb-row" style={{ gap: 8 }}>
      {(["common", "solid", "rare", "epic", "legendary", "divine"] as Rarity[]).map((rarity) => (
        <BagCell key={rarity} label={\`Предмет · \${rarity}\`} filled rarity={rarity} art="weapon" />
      ))}
    </div>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 44px)", gap: 8 }}>
      {Array.from({ length: 42 }, (_, index) => (
        <BagCell key={index} label={\`Ячейка \${index + 1}\`} />
      ))}
    </div>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 44px)", gap: 8 }}>
      {Array.from({ length: 42 }, (_, index) => {
        const item = ITEMS[index];
        return item ? (
          <BagCell key={index} label={item.name} filled rarity={item.rarity} art={item.art} />
        ) : (
          <BagCell key={index} label="Пустая ячейка" />
        );
      })}
    </div>
  ),
}`,...f.parameters?.docs?.source}}}})))()}m();export{c as Empty,s as Filled,d as Grid,u as Rarities,l as Recommended,f as Sparse,p as __namedExportsOrder,o as default};