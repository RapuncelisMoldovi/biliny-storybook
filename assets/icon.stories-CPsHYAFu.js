import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-CNTZuhmv.js";import{n,r,t as i}from"./icon-Bo8muj7c.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{r(),a=t(),o={title:`Components/Icon`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Painted 64 px coins, shown at 16, 20, 24 or 32. Gold and silver are kept here so they can move into the prototype later. The prototype itself marks health and stats with text, not a painted heart.`}}},args:{name:`gold`,size:32},argTypes:{name:{control:`inline-radio`,options:Object.keys(i)},size:{control:`inline-radio`,options:[16,20,24,32]},label:{control:`text`}}},s={},c={args:{name:`silver`}},l={render:()=>(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:24},children:Object.keys(i).map(e=>(0,a.jsxs)(`div`,{className:`sb-col`,style:{alignItems:`center`,gap:8},children:[(0,a.jsx)(n,{name:e,size:32}),(0,a.jsx)(`span`,{className:`muted`,style:{fontSize:12},children:i[e]}),(0,a.jsx)(`code`,{className:`dim`,style:{fontSize:12},children:e})]},e))})},u={render:()=>(0,a.jsx)(`div`,{className:`sb-col`,style:{gap:16},children:[`gold`,`silver`].map(e=>(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:16},children:[16,20,24,32].map(t=>(0,a.jsx)(n,{name:e,size:t},`${e}-${t}`))},e))})},d={args:{name:`silver`,size:24,label:`Сребро`}},f=[`Gold`,`Silver`,`Set`,`Sizes`,`Labelled`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { name: "silver" } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row" style={{ gap: 24 }}>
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
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      {(["gold", "silver"] as const).map((name) => (
        <div key={name} className="sb-row" style={{ gap: 16 }}>
          {[16, 20, 24, 32].map((size) => (
            <Icon key={\`\${name}-\${size}\`} name={name} size={size as 16 | 20 | 24 | 32} />
          ))}
        </div>
      ))}
    </div>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { name: "silver", size: 24, label: "Сребро" },
}`,...d.parameters?.docs?.source}}}})))()}p();export{s as Gold,d as Labelled,l as Set,c as Silver,u as Sizes,f as __namedExportsOrder,o as default};