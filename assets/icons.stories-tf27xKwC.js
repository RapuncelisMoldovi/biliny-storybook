import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-BnKncWB9.js";import{n,r,t as i}from"./icon-CZDnbL4D.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{r(),a=t(),o={title:`Foundations/Icons`,parameters:{docs:{description:{component:`Three painted icons carry the purse and health: gold, silver and a heart. They are 64 px sources shown at 16 px beside a bar or a price, never stretched. Everything else is still a glyph on a 16 px box in the current text colour; an icon-only control needs an accessible name, and a decorative icon is hidden from the tree.`}}},tags:[`autodocs`]},s=[`⚔`,`✦`,`←`,`▲`,`▣`,`✋`,`◈`,`⚡`,`♥`,`◤`,`Ⅱ`,`▽`],c={render:()=>(0,a.jsxs)(`div`,{className:`sb-col`,style:{gap:16},children:[(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:32},children:Object.keys(i).map(e=>(0,a.jsxs)(`div`,{className:`sb-col`,style:{alignItems:`center`,gap:8},children:[(0,a.jsx)(n,{name:e,size:32}),(0,a.jsx)(`span`,{className:`muted`,style:{fontSize:12},children:i[e]}),(0,a.jsx)(`code`,{className:`dim`,style:{fontSize:12},children:e})]},e))}),(0,a.jsxs)(`div`,{className:`sb-row`,style:{gap:16,paddingTop:8},children:[(0,a.jsx)(n,{name:`heart`,size:16}),(0,a.jsx)(`span`,{className:`muted`,children:`Здоровье`}),(0,a.jsx)(n,{name:`gold`,size:16}),(0,a.jsx)(`span`,{className:`muted`,children:`2`}),(0,a.jsx)(n,{name:`silver`,size:16}),(0,a.jsx)(`span`,{className:`muted`,children:`50`})]}),(0,a.jsx)(`p`,{className:`muted`,style:{fontSize:12,maxWidth:420},children:`16 px рядом со шкалой и ценой; 64 px исходник всегда уменьшается, не растягивается. Иконка декоративная, если рядом уже есть подпись или число.`})]})},l={render:()=>(0,a.jsxs)(`div`,{className:`sb-col`,style:{gap:16},children:[(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:16},children:s.map(e=>(0,a.jsx)(`span`,{style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,width:48,height:48,border:`1px solid var(--line)`,borderRadius:8,fontSize:18,color:`var(--gold-bright)`},children:e},e))}),(0,a.jsx)(`p`,{className:`muted`,style:{fontSize:12},children:`Глифы — временная замена остальному набору. Постоянные иконки рисуются на сетке 16×16, штрих 1.5, цвет currentColor.`})]})},u=[`Painted`,`GlyphFallback`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <div className="sb-row" style={{ gap: 32 }}>
        {(Object.keys(ICON_NAMES) as IconName[]).map((name) => (
          <div key={name} className="sb-col" style={{ alignItems: "center", gap: 8 }}>
            <Icon name={name} size={32} />
            <span className="muted" style={{ fontSize: 12 }}>
              {ICON_NAMES[name]}
            </span>
            <code className="dim" style={{ fontSize: 12 }}>
              {name}
            </code>
          </div>
        ))}
      </div>
      <div className="sb-row" style={{ gap: 16, paddingTop: 8 }}>
        <Icon name="heart" size={16} />
        <span className="muted">Здоровье</span>
        <Icon name="gold" size={16} />
        <span className="muted">2</span>
        <Icon name="silver" size={16} />
        <span className="muted">50</span>
      </div>
      <p className="muted" style={{ fontSize: 12, maxWidth: 420 }}>
        16 px рядом со шкалой и ценой; 64 px исходник всегда уменьшается, не растягивается. Иконка декоративная,
        если рядом уже есть подпись или число.
      </p>
    </div>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <div className="sb-row" style={{ gap: 16 }}>
        {GLYPHS.map((glyph) => (
          <span
            key={glyph}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              border: "1px solid var(--line)",
              borderRadius: 8,
              fontSize: 18,
              color: "var(--gold-bright)",
            }}
          >
            {glyph}
          </span>
        ))}
      </div>
      <p className="muted" style={{ fontSize: 12 }}>
        Глифы — временная замена остальному набору. Постоянные иконки рисуются на сетке 16×16, штрих 1.5, цвет currentColor.
      </p>
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as GlyphFallback,c as Painted,u as __namedExportsOrder,o as default};