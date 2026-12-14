import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-0fubBRUu.js";import{n,r,t as i}from"./icon-BrW4ahbm.js";import{n as a,t as o}from"./stats-BWSoo1Pl.js";function s({children:e}){return(0,c.jsx)(`span`,{style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,width:32,height:32,border:`1px solid var(--line)`,fontSize:16,color:`var(--gold-bright)`},children:e})}var c,l,u,d,f,p;function m(){return(m=e((()=>{a(),r(),c=t(),l={title:`Foundations/Icons`,parameters:{docs:{description:{component:`Every mark from the three prototype screens, plus the painted gold and silver coins in the purse. The coins are 64 px sources shown small. The other marks are the same text the prototype prints.`}}},tags:[`autodocs`]},u=[{title:`Шапка`,marks:[`◄`,`🔊`,`🔇`,`⚡`,`⚔`,`×`]},{title:`Тосты`,marks:[`i`,`✓`,`!`]},{title:`Меню карты`,marks:[`🧭`,`🛡️`,`⚔️`,`📜`,`⚖️`,`🔥`]},{title:`Точки карты`,marks:[`🏰`,`🏚️`,`🌲`,`💀`,`🕯️`,`⚔️`]},{title:`Легенда`,marks:[`◈`,`◆`,`◇`]},{title:`Герой`,marks:[`⚖️`,`✓`,...Object.values(o),`⚡`,`☾`,`►`,`↺`]},{title:`Умения`,marks:[`⚔`,`➜`,`◆`,`✹`,`❖`,`⚡`,`✦`,`☾`,`✚`,`◍`,`↩`]}],d={render:()=>(0,c.jsxs)(`div`,{className:`sb-col`,style:{gap:16},children:[(0,c.jsx)(`div`,{className:`sb-row`,style:{gap:32},children:Object.keys(i).map(e=>(0,c.jsxs)(`div`,{className:`sb-col`,style:{alignItems:`center`,gap:8},children:[(0,c.jsx)(n,{name:e,size:32}),(0,c.jsx)(`span`,{className:`muted`,style:{fontSize:12},children:i[e]}),(0,c.jsx)(`code`,{className:`dim`,style:{fontSize:12},children:e})]},e))}),(0,c.jsxs)(`div`,{className:`sb-row`,style:{gap:8,alignItems:`center`},children:[(0,c.jsx)(n,{name:`gold`,size:16}),(0,c.jsx)(`b`,{className:`num`,children:`2`}),(0,c.jsx)(`span`,{className:`muted`,children:`зл`}),(0,c.jsx)(n,{name:`silver`,size:16}),(0,c.jsx)(`b`,{className:`num`,children:`50`}),(0,c.jsx)(`span`,{className:`muted`,children:`ср`})]}),(0,c.jsx)(`p`,{className:`muted`,style:{fontSize:12,maxWidth:480},children:`Те же два файла, что в шапке прототипа: 16 px рядом с числом. Исходник 64 px не растягивается.`})]})},f={render:()=>(0,c.jsx)(`div`,{className:`sb-col`,style:{gap:16},children:u.map(e=>(0,c.jsxs)(`div`,{className:`sb-col`,style:{gap:8},children:[(0,c.jsx)(`span`,{className:`cap`,children:e.title}),(0,c.jsx)(`div`,{className:`sb-row`,style:{gap:8},children:e.marks.map((t,n)=>(0,c.jsx)(s,{children:t},`${e.title}-${n}`))})]},e.title))})},p=[`Painted`,`Marks`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
      <div className="sb-row" style={{ gap: 8, alignItems: "center" }}>
        <Icon name="gold" size={16} />
        <b className="num">2</b>
        <span className="muted">зл</span>
        <Icon name="silver" size={16} />
        <b className="num">50</b>
        <span className="muted">ср</span>
      </div>
      <p className="muted" style={{ fontSize: 12, maxWidth: 480 }}>
        Те же два файла, что в шапке прототипа: 16 px рядом с числом. Исходник 64 px не растягивается.
      </p>
    </div>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      {GROUPS.map((group) => (
        <div key={group.title} className="sb-col" style={{ gap: 8 }}>
          <span className="cap">{group.title}</span>
          <div className="sb-row" style={{ gap: 8 }}>
            {group.marks.map((mark, index) => (
              <Mark key={\`\${group.title}-\${index}\`}>{mark}</Mark>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Marks,d as Painted,p as __namedExportsOrder,l as default};