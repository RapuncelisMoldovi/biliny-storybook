import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-1b_f5eis.js";var n,r,i,a,o,s;function c(){return(c=e((()=>{n=t(),r={title:`Foundations/Spacing`,parameters:{docs:{description:{component:`A 4 px base grid. Every padding, margin, gap and offset is a multiple of 4; the toolbar switch overlays the grid so a review can see the leak immediately. A value that is not a multiple of 4 is a bug, not a nuance.`}}},tags:[`autodocs`]},i=[4,8,12,16,20,24,32],a={render:()=>(0,n.jsx)(`div`,{className:`sb-col`,style:{gap:8},children:i.map(e=>(0,n.jsxs)(`div`,{className:`sb-row`,style:{gap:16},children:[(0,n.jsx)(`code`,{style:{width:48},children:e}),(0,n.jsx)(`span`,{style:{width:e,height:24,background:`var(--gold)`,borderRadius:2}}),(0,n.jsxs)(`span`,{className:`muted`,style:{fontSize:12},children:[e===4&&`иконка и подпись, бейдж`,e===8&&`строки, ячейки, панели инструментов`,e===12&&`внутри блока, под заголовком`,e===16&&`между блоками в колонке`,e===20&&`отступ контейнера`,e===24&&`край экрана, вокруг разделителя`,e===32&&`заголовок экрана, прижатый к краю`]})]},e))})},o={render:()=>(0,n.jsx)(`div`,{className:`sb-root`,"data-grid":`on`,style:{width:480},children:(0,n.jsxs)(`div`,{className:`panel panel--padded`,style:{margin:24},children:[(0,n.jsx)(`p`,{className:`cap`,children:`Включи «4 px grid» в панели инструментов`}),(0,n.jsx)(`p`,{className:`muted`,style:{marginTop:8,fontSize:12},children:`Красная сетка показывает шаг. Всё, что не попадает на линии, — ошибка раскладки.`})]})})},s=[`Scale`,`GridOverlay`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 8 }}>
      {SCALE.map((step) => (
        <div key={step} className="sb-row" style={{ gap: 16 }}>
          <code style={{ width: 48 }}>{step}</code>
          <span style={{ width: step, height: 24, background: "var(--gold)", borderRadius: 2 }} />
          <span className="muted" style={{ fontSize: 12 }}>
            {step === 4 && "иконка и подпись, бейдж"}
            {step === 8 && "строки, ячейки, панели инструментов"}
            {step === 12 && "внутри блока, под заголовком"}
            {step === 16 && "между блоками в колонке"}
            {step === 20 && "отступ контейнера"}
            {step === 24 && "край экрана, вокруг разделителя"}
            {step === 32 && "заголовок экрана, прижатый к краю"}
          </span>
        </div>
      ))}
    </div>
  ),
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-root" data-grid="on" style={{ width: 480 }}>
      <div className="panel panel--padded" style={{ margin: 24 }}>
        <p className="cap">Включи «4 px grid» в панели инструментов</p>
        <p className="muted" style={{ marginTop: 8, fontSize: 12 }}>
          Красная сетка показывает шаг. Всё, что не попадает на линии, — ошибка раскладки.
        </p>
      </div>
    </div>
  ),
}`,...o.parameters?.docs?.source}}}})))()}c();export{o as GridOverlay,a as Scale,s as __namedExportsOrder,r as default};