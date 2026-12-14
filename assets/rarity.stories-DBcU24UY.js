import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-CHHEwPoI.js";import{n,r,t as i}from"./rarity-DCvma-WZ.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{r(),a=t(),o={title:`Foundations/Rarity`,parameters:{docs:{description:{component:`Rarity is carried by the colour of the item frame — there is no badge, shape or gem inside it. Bronze is ordinary, green is solid, blue is rare, purple is epic, orange is legendary, gold is divine. The tier name stays in the accessible name and the item tooltip, so it is never colour alone. Divine keeps that glow, and it is the only frame that moves: three sparks blink on a 6 s loop. Reduced motion leaves the glow.`}}},tags:[`autodocs`]},s={render:()=>(0,a.jsx)(`div`,{className:`sb-col`,style:{gap:12},children:Object.keys(i).map(e=>(0,a.jsxs)(`div`,{className:`sb-row`,style:{gap:16},children:[(0,a.jsx)(n,{rarity:e,size:56}),(0,a.jsx)(`span`,{style:{width:120},children:i[e].name}),(0,a.jsx)(`span`,{className:`muted num`,style:{width:64},children:i[e].multiplier}),(0,a.jsx)(`span`,{className:`dim`,style:{fontSize:12},children:e})]},e))})},c={render:()=>(0,a.jsxs)(`div`,{className:`sb-col`,style:{gap:12},children:[(0,a.jsx)(`p`,{className:`muted`,style:{fontSize:12},children:`Одна и та же рамка в трёх размерах: слот 56, ячейка мешка 44, строка торговца — рамка строки.`}),(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:12},children:Object.keys(i).map(e=>(0,a.jsx)(n,{rarity:e,size:56},e))}),(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:12},children:Object.keys(i).map(e=>(0,a.jsx)(n,{rarity:e,size:44,radius:6},e))})]})},l={render:()=>(0,a.jsxs)(`div`,{className:`sb-col`,style:{gap:8},children:[(0,a.jsx)(`p`,{children:`Цвет — визуальный сигнал; имя редкости остаётся текстом:`}),Object.keys(i).map(e=>(0,a.jsxs)(`div`,{className:`sb-row`,style:{gap:12},children:[(0,a.jsx)(n,{rarity:e,size:32,radius:6,label:i[e].name}),(0,a.jsxs)(`span`,{children:[i[e].name,` · `,i[e].multiplier]})]},e))]})},u={render:()=>(0,a.jsxs)(`div`,{className:`sb-col`,style:{gap:16},children:[(0,a.jsx)(`p`,{className:`muted`,style:{fontSize:12,maxWidth:420},children:`Девять секунд на круг: свет идёт по рамке, три пылинки поднимаются, звезда вспыхивает один раз. При reduced motion остаётся только золотая рамка со свечением.`}),(0,a.jsxs)(`div`,{className:`sb-row`,style:{gap:16},children:[(0,a.jsx)(n,{rarity:`divine`,size:56}),(0,a.jsx)(n,{rarity:`divine`,size:44,radius:6}),(0,a.jsx)(n,{rarity:`divine`,size:32,radius:6})]})]})},d=[`Frames`,`InContext`,`Labels`,`Divine`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <div key={rarity} className="sb-row" style={{ gap: 16 }}>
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
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      <p className="muted" style={{ fontSize: 12 }}>
        Одна и та же рамка в трёх размерах: слот 56, ячейка мешка 44, строка торговца — рамка строки.
      </p>
      <div className="sb-row" style={{ gap: 12 }}>
        {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
          <RarityFrame key={rarity} rarity={rarity} size={56} />
        ))}
      </div>
      <div className="sb-row" style={{ gap: 12 }}>
        {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
          <RarityFrame key={rarity} rarity={rarity} size={44} radius={6} />
        ))}
      </div>
    </div>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 8 }}>
      <p>Цвет — визуальный сигнал; имя редкости остаётся текстом:</p>
      {(Object.keys(RARITIES) as Rarity[]).map((rarity) => (
        <div key={rarity} className="sb-row" style={{ gap: 12 }}>
          <RarityFrame rarity={rarity} size={32} radius={6} label={RARITIES[rarity].name} />
          <span>
            {RARITIES[rarity].name} · {RARITIES[rarity].multiplier}
          </span>
        </div>
      ))}
    </div>
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <p className="muted" style={{ fontSize: 12, maxWidth: 420 }}>
        Девять секунд на круг: свет идёт по рамке, три пылинки поднимаются, звезда вспыхивает один раз. При
        reduced motion остаётся только золотая рамка со свечением.
      </p>
      <div className="sb-row" style={{ gap: 16 }}>
        <RarityFrame rarity="divine" size={56} />
        <RarityFrame rarity="divine" size={44} radius={6} />
        <RarityFrame rarity="divine" size={32} radius={6} />
      </div>
    </div>
  ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Divine,s as Frames,c as InContext,l as Labels,d as __namedExportsOrder,o as default};