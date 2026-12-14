import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-0fubBRUu.js";import{n,t as r}from"./panel-onRnm71f.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{n(),i=t(),a={title:`Components/Panel`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`The forged surface. A gold-iron edge, a rivet in each corner, and no radius. Content owns its own padding.`}}},args:{children:`Содержимое панели`,label:`Панель`}},o={render:e=>(0,i.jsx)(`div`,{style:{width:320},children:(0,i.jsx)(r,{...e})})},s={args:{className:`panel--padded`},render:e=>(0,i.jsx)(`div`,{style:{width:320},children:(0,i.jsx)(r,{...e})})},c={render:()=>(0,i.jsx)(`div`,{style:{width:320},children:(0,i.jsxs)(r,{className:`panel--padded`,label:`Внешняя`,children:[(0,i.jsx)(`p`,{className:`cap`,children:`Журнал`}),(0,i.jsx)(r,{className:`panel--padded`,label:`Внутренняя`,children:(0,i.jsx)(`span`,{className:`muted`,children:`Вложенная панель не меняет границу`})})]})})},l=[`Default`,`Padded`,`Nested`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ render: (args) => <div style={{ width: 320 }}><Panel {...args} /></div> }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: { className: "panel--padded" },
  render: (args) => <div style={{ width: 320 }}><Panel {...args} /></div>,
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as Nested,s as Padded,l as __namedExportsOrder,a as default};