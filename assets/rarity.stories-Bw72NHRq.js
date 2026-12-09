import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-1b_f5eis.js";import{n,r,t as i}from"./rarity-DDnqb4ae.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{r(),a=t(),o={title:`Components/Rarity frame`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Rarity is the colour of the item frame: bronze, green, blue, purple, orange, gold. There is no badge, diamond or dot inside the frame — the border does the whole job. The tier name stays in the slot's accessible name and in the item tooltip.`}}},args:{rarity:`rare`,size:56,radius:8},argTypes:{rarity:{control:`select`,options:Object.keys(i)},size:{control:{type:`range`,min:24,max:96,step:4}},radius:{control:{type:`range`,min:0,max:12,step:2}}}},s={},c={render:()=>(0,a.jsx)(`div`,{className:`sb-col`,style:{gap:12},children:Object.keys(i).map(e=>(0,a.jsxs)(`div`,{className:`sb-row`,style:{gap:16},children:[(0,a.jsx)(n,{rarity:e,size:56}),(0,a.jsx)(`span`,{style:{width:120},children:i[e].name}),(0,a.jsx)(`span`,{className:`muted num`,style:{width:64},children:i[e].multiplier}),(0,a.jsx)(`span`,{className:`dim`,style:{fontSize:12},children:e})]},e))})},l={render:()=>(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:12},children:Object.keys(i).map(e=>(0,a.jsx)(n,{rarity:e,size:44,radius:6},e))})},u=[`Rare`,`AllTiers`,`BagSized`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <div className="sb-row" key={rarity} style={{ gap: 16 }}>
          <RarityFrame rarity={rarity} size={56} />
          <span style={{ width: 120 }}>{RARITIES[rarity].name}</span>
          <span className="muted num" style={{ width: 64 }}>
            {RARITIES[rarity].multiplier}
          </span>
          <span className="dim" style={{ fontSize: 12 }}>
            {rarity}
          </span>
        </div>
      ))}
    </div>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <RarityFrame key={rarity} rarity={rarity} size={44} radius={6} />
      ))}
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as AllTiers,l as BagSized,s as Rare,u as __namedExportsOrder,o as default};