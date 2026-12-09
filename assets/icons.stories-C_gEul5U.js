import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-B2aLJ_f9.js";var n,r,i,a,o;function s(){return(s=e((()=>{n=t(),r={title:`Foundations/Icons`,parameters:{docs:{description:{component:`Icons are 16 px glyphs in the current text colour, drawn on the same 16 px box, with an 8 px gap to the label. An icon-only control needs an accessible name; a decorative icon is hidden from the tree.`}}},tags:[`autodocs`]},i=[`⚔`,`✦`,`←`,`▲`,`▣`,`✋`,`◈`,`⚡`,`♥`,`◤`,`Ⅱ`,`▽`],a={render:()=>(0,n.jsxs)(`div`,{className:`sb-col`,style:{gap:16},children:[(0,n.jsx)(`div`,{className:`sb-row`,style:{gap:16},children:i.map(e=>(0,n.jsx)(`span`,{style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,width:48,height:48,border:`1px solid var(--line)`,borderRadius:8,fontSize:18,color:`var(--gold-bright)`},children:e},e))}),(0,n.jsx)(`p`,{className:`muted`,style:{fontSize:12},children:`Глифы — временная замена набору иконок. Постоянный набор рисуется на сетке 16×16, штрих 1.5, цвет currentColor.`})]})},o=[`Set`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
        Глифы — временная замена набору иконок. Постоянный набор рисуется на сетке 16×16, штрих 1.5, цвет currentColor.
      </p>
    </div>
  ),
}`,...a.parameters?.docs?.source}}}})))()}s();export{a as Set,o as __namedExportsOrder,r as default};