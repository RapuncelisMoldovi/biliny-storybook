import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-BfKf7s5v.js";import{n,r,t as i}from"./rarity-BPcajJ10.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{r(),a=t(),o={title:`Components/Rarity frame`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Rarity is the colour of the item frame: bronze, green, blue, purple, orange, gold. There is no badge, diamond or dot inside the frame — the border does the whole job. The tier name stays in the slot's accessible name and in the item tooltip. The divine frame carries a slow travelling light, three motes of dust and one small star; all three stop under reduced motion.`}}},args:{rarity:`rare`,size:56,radius:8},argTypes:{rarity:{control:`select`,options:Object.keys(i)},size:{control:{type:`range`,min:24,max:96,step:4}},radius:{control:{type:`range`,min:0,max:12,step:2}}}},s={},c={args:{rarity:`divine`,size:56}},l={name:`Divine · bag size`,args:{rarity:`divine`,size:44,radius:6}},u={render:()=>(0,a.jsx)(`div`,{className:`sb-col`,style:{gap:12},children:Object.keys(i).map(e=>(0,a.jsxs)(`div`,{className:`sb-row`,style:{gap:16},children:[(0,a.jsx)(n,{rarity:e,size:56}),(0,a.jsx)(`span`,{style:{width:120},children:i[e].name}),(0,a.jsx)(`span`,{className:`muted num`,style:{width:64},children:i[e].multiplier}),(0,a.jsx)(`span`,{className:`dim`,style:{fontSize:12},children:e})]},e))})},d={render:()=>(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:12},children:Object.keys(i).map(e=>(0,a.jsx)(n,{rarity:e,size:44,radius:6},e))})},f=[`Rare`,`Divine`,`DivineAtBagSize`,`AllTiers`,`BagSized`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: { rarity: "divine", size: 56 },
}`,...c.parameters?.docs?.source},description:{story:`The sacred frame: a 9 s turn of light, dust rising, one star. Watch for a full cycle.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Divine · bag size",
  args: { rarity: "divine", size: 44, radius: 6 },
}`,...l.parameters?.docs?.source},description:{story:`At bag size the same effect must stay readable and not turn into a lamp.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <RarityFrame key={rarity} rarity={rarity} size={44} radius={6} />
      ))}
    </div>
  ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as AllTiers,d as BagSized,c as Divine,l as DivineAtBagSize,s as Rare,f as __namedExportsOrder,o as default};