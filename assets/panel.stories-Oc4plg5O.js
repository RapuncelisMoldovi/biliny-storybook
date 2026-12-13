import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-BkwZ5leC.js";import"./panel-CCmz0oEG.js";function n({children:e,className:t,label:n}){return(0,r.jsx)(`section`,{className:[`panel`,t].filter(Boolean).join(` `),"aria-label":n,children:e})}var r;function i(){return(i=e((()=>{r=t()})))()}var a,o,s,c,l,u;function d(){return(d=e((()=>{i(),a=t(),o={title:`Components/Panel`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`The forged surface. A gold-iron edge, a rivet in each corner, and no radius. Content owns its own padding.`}}},args:{children:`Содержимое панели`,label:`Панель`}},s={render:e=>(0,a.jsx)(`div`,{style:{width:320},children:(0,a.jsx)(n,{...e})})},c={args:{className:`panel--padded`},render:e=>(0,a.jsx)(`div`,{style:{width:320},children:(0,a.jsx)(n,{...e})})},l={render:()=>(0,a.jsx)(`div`,{style:{width:320},children:(0,a.jsxs)(n,{className:`panel--padded`,label:`Внешняя`,children:[(0,a.jsx)(`p`,{className:`cap`,children:`Журнал`}),(0,a.jsx)(n,{className:`panel--padded`,label:`Внутренняя`,children:(0,a.jsx)(`span`,{className:`muted`,children:`Вложенная панель не меняет границу`})})]})})},u=[`Default`,`Padded`,`Nested`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ render: (args) => <div style={{ width: 320 }}><Panel {...args} /></div> }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: { className: "panel--padded" },
  render: (args) => <div style={{ width: 320 }}><Panel {...args} /></div>,
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ width: 320 }}>
      <Panel className="panel--padded" label="Внешняя">
        <p className="cap">Журнал</p>
        <Panel className="panel--padded" label="Внутренняя">
          <span className="muted">Вложенная панель не меняет границу</span>
        </Panel>
      </Panel>
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{s as Default,l as Nested,c as Padded,u as __namedExportsOrder,o as default};