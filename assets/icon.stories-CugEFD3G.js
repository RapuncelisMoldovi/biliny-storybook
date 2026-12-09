import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-BnKncWB9.js";import{n,r,t as i}from"./icon-CZDnbL4D.js";var a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{r(),a=t(),o={title:`Components/Icon`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Painted 64 px sources shown at 16, 20, 24 or 32. Gold and silver mark the purse, the heart marks health next to its bar. The icons are decorative by default: the pill, row or bar already carries the name, so a screen reader does not hear «Здоровье» twice.`}}},args:{name:`gold`,size:32},argTypes:{name:{control:`inline-radio`,options:Object.keys(i)},size:{control:`inline-radio`,options:[16,20,24,32]},label:{control:`text`}}},s={},c={args:{name:`silver`}},l={args:{name:`heart`}},u={render:()=>(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:24},children:Object.keys(i).map(e=>(0,a.jsxs)(`div`,{className:`sb-col`,style:{alignItems:`center`,gap:8},children:[(0,a.jsx)(n,{name:e,size:32}),(0,a.jsx)(`span`,{className:`muted`,style:{fontSize:12},children:i[e]}),(0,a.jsx)(`code`,{className:`dim`,style:{fontSize:12},children:e})]},e))})},d={render:()=>(0,a.jsxs)(`div`,{className:`sb-col`,style:{gap:16},children:[(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:16},children:[16,20,24,32].map(e=>(0,a.jsx)(n,{name:`gold`,size:e},`gold-${e}`))}),(0,a.jsx)(`div`,{className:`sb-row`,style:{gap:16},children:[16,20,24,32].map(e=>(0,a.jsx)(n,{name:`heart`,size:e},`heart-${e}`))})]})},f={args:{name:`heart`,size:24,label:`Здоровье`}},p=[`Gold`,`Silver`,`Heart`,`Set`,`Sizes`,`Labelled`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { name: "silver" } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { name: "heart" } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 16 }}>
      <div className="sb-row" style={{ gap: 16 }}>
        {[16, 20, 24, 32].map((size) => (
          <Icon key={\`gold-\${size}\`} name="gold" size={size as 16 | 20 | 24 | 32} />
        ))}
      </div>
      <div className="sb-row" style={{ gap: 16 }}>
        {[16, 20, 24, 32].map((size) => (
          <Icon key={\`heart-\${size}\`} name="heart" size={size as 16 | 20 | 24 | 32} />
        ))}
      </div>
    </div>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { name: "heart", size: 24, label: "Здоровье" },
}`,...f.parameters?.docs?.source}}}})))()}m();export{s as Gold,l as Heart,f as Labelled,u as Set,c as Silver,d as Sizes,p as __namedExportsOrder,o as default};