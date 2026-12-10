import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-CNTZuhmv.js";import{n,r,t as i}from"./icon-Bo8muj7c.js";import{n as a,t as o}from"./stats-BWSoo1Pl.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{a(),r(),s=t(),c={title:`Foundations/Icons`,parameters:{docs:{description:{component:`Gold and silver are the only painted icons, kept so they can move into the prototype. Everything else on the prototype is a text mark: stats, skills, the header and the toasts.`}}},tags:[`autodocs`]},l=[`◄`,`🔊`,`⚡`,`⚔`,`↺`,`×`,...Object.values(o),`➜`,`◆`,`✹`,`❖`,`✦`,`☾`,`✚`,`◍`,`↩`],u={render:()=>(0,s.jsxs)(`div`,{className:`sb-col`,style:{gap:16},children:[(0,s.jsx)(`div`,{className:`sb-row`,style:{gap:32},children:Object.keys(i).map(e=>(0,s.jsxs)(`div`,{className:`sb-col`,style:{alignItems:`center`,gap:8},children:[(0,s.jsx)(n,{name:e,size:32}),(0,s.jsx)(`span`,{className:`muted`,style:{fontSize:12},children:i[e]}),(0,s.jsx)(`code`,{className:`dim`,style:{fontSize:12},children:e})]},e))}),(0,s.jsxs)(`div`,{className:`sb-row`,style:{gap:16,paddingTop:8},children:[(0,s.jsx)(n,{name:`gold`,size:16}),(0,s.jsx)(`span`,{className:`muted`,children:`2`}),(0,s.jsx)(n,{name:`silver`,size:16}),(0,s.jsx)(`span`,{className:`muted`,children:`50`})]}),(0,s.jsx)(`p`,{className:`muted`,style:{fontSize:12,maxWidth:420},children:`64 px исходник всегда уменьшается. В прототипе кошель пока рисуется ромбом и текстом «2 зл 50 ср»; эти две монеты переедут туда отдельно.`})]})},d={render:()=>(0,s.jsxs)(`div`,{className:`sb-col`,style:{gap:16},children:[(0,s.jsx)(`div`,{className:`sb-row`,style:{gap:8},children:l.map(e=>(0,s.jsx)(`span`,{style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,width:32,height:32,border:`1px solid var(--line)`,fontSize:16,color:`var(--gold-bright)`},children:e},e))}),(0,s.jsx)(`p`,{className:`muted`,style:{fontSize:12,maxWidth:420},children:`Знаки прототипа: шапка, характеристики, умения и тосты. Это текст, не отдельный набор картинок.`})]})},f=[`Painted`,`Marks`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
        <Icon name="gold" size={16} />
        <span className="muted">2</span>
        <Icon name="silver" size={16} />
        <span className="muted">50</span>
      </div>
      <p className="muted" style={{ fontSize: 12, maxWidth: 420 }}>
        64 px исходник всегда уменьшается. В прототипе кошель пока рисуется ромбом и текстом «2 зл 50 ср»; эти две
        монеты переедут туда отдельно.
      </p>
    </div>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <div className="sb-row" style={{ gap: 8 }}>
        {MARKS.map((mark) => (
          <span
            key={mark}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 32,
              height: 32,
              border: "1px solid var(--line)",
              fontSize: 16,
              color: "var(--gold-bright)",
            }}
          >
            {mark}
          </span>
        ))}
      </div>
      <p className="muted" style={{ fontSize: 12, maxWidth: 420 }}>
        Знаки прототипа: шапка, характеристики, умения и тосты. Это текст, не отдельный набор картинок.
      </p>
    </div>
  ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Marks,u as Painted,f as __namedExportsOrder,c as default};