import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-BLoR2l3S.js";import{n,r,t as i}from"./rarity-6SD6vbS_.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{r(),a=t(),o={title:`Components/Rarity badge`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Six tiers. The shape changes with the tier, so the badge still reads in greyscale: outline square, filled square, diamond, ringed diamond, glowing diamond, diamond with an inner dot. Multipliers are data, not styling.`}}},args:{rarity:`rare`,withLabel:!0,size:`md`},argTypes:{rarity:{control:`select`,options:Object.keys(i)},withLabel:{control:`boolean`},size:{control:`inline-radio`,options:[`sm`,`md`]}}},s={},c={render:()=>(0,a.jsx)(`div`,{className:`sb-col`,style:{gap:12},children:Object.keys(i).map(e=>(0,a.jsxs)(`div`,{className:`sb-row`,style:{gap:12},children:[(0,a.jsx)(n,{rarity:e,size:`md`}),(0,a.jsx)(`span`,{style:{width:120},children:i[e].name}),(0,a.jsx)(`span`,{className:`muted num`,children:i[e].multiplier})]},e))})},l={render:()=>(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:12},children:Object.keys(i).map(e=>(0,a.jsx)(n,{rarity:e,size:`sm`},e))})},u=[`Rare`,`AllTiers`,`SmallMarkers`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <div className="sb-row" key={rarity} style={{ gap: 12 }}>
          <RarityBadge rarity={rarity} size="md" />
          <span style={{ width: 120 }}>{RARITIES[rarity].name}</span>
          <span className="muted num">{RARITIES[rarity].multiplier}</span>
        </div>
      ))}
    </div>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <RarityBadge key={rarity} rarity={rarity} size="sm" />
      ))}
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as AllTiers,s as Rare,l as SmallMarkers,u as __namedExportsOrder,o as default};