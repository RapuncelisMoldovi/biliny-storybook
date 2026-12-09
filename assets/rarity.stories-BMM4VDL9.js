import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-BLoR2l3S.js";import{n,r,t as i}from"./rarity-6SD6vbS_.js";var a,o,s,c,l;function u(){return(u=e((()=>{r(),a=t(),o={title:`Foundations/Rarity`,parameters:{docs:{description:{component:`Six tiers, each with a colour, a shape and a multiplier. The shape is the accessible signal: a greyscale screenshot must still show which tier a slot is. The multiplier is data, used by the server.`}}},tags:[`autodocs`]},s={render:()=>(0,a.jsx)(`div`,{className:`sb-col`,style:{gap:12},children:Object.keys(i).map(e=>(0,a.jsxs)(`div`,{className:`sb-row`,style:{gap:16},children:[(0,a.jsx)(n,{rarity:e,size:`md`}),(0,a.jsx)(`span`,{style:{width:120},children:i[e].name}),(0,a.jsx)(`span`,{className:`muted num`,style:{width:64},children:i[e].multiplier}),(0,a.jsx)(`span`,{className:`dim`,style:{fontSize:12},children:e})]},e))})},c={render:()=>(0,a.jsx)(`div`,{style:{filter:`grayscale(1)`},children:(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:24},children:Object.keys(i).map(e=>(0,a.jsxs)(`div`,{className:`sb-col`,style:{alignItems:`center`,gap:4},children:[(0,a.jsx)(n,{rarity:e,size:`md`}),(0,a.jsx)(`span`,{style:{fontSize:12},children:i[e].name})]},e))})})},l=[`Tiers`,`Greyscale`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <div key={rarity} className="sb-row" style={{ gap: 16 }}>
          <RarityBadge rarity={rarity} size="md" />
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
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ filter: "grayscale(1)" }}>
      <div className="sb-row" style={{ gap: 24 }}>
        {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
          <div key={rarity} className="sb-col" style={{ alignItems: "center", gap: 4 }}>
            <RarityBadge rarity={rarity} size="md" />
            <span style={{ fontSize: 12 }}>{RARITIES[rarity].name}</span>
          </div>
        ))}
      </div>
    </div>
  ),
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Greyscale,s as Tiers,l as __namedExportsOrder,o as default};