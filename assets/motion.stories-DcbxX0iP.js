import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-CBAxYM10.js";var n,r,i,a,o,s;function c(){return(c=e((()=>{n=t(),r={title:`Foundations/Motion`,parameters:{docs:{description:{component:`Motion serves mood, never gameplay. Hover is 120 ms, press is 80 ms, both on cubic-bezier(.2,0,0,1). Every transition has a reduced-motion path; the toolbar switch proves it without a reboot.`}}},tags:[`autodocs`]},i=(e,t)=>(0,n.jsxs)(`div`,{className:`sb-row`,style:{gap:16},children:[(0,n.jsxs)(`span`,{className:`muted`,style:{width:160,fontSize:12},children:[e,` · `,t,` ms`]}),(0,n.jsx)(`span`,{className:`motion-demo`,style:{transitionDuration:`${t}ms`,transitionTimingFunction:`var(--ease)`},children:`Наведи`})]},e),a={render:()=>(0,n.jsxs)(`div`,{className:`sb-col`,style:{gap:12},children:[i(`Наведение`,120),i(`Нажатие`,80),(0,n.jsx)(`style`,{children:`
        .motion-demo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 160px;
          height: 44px;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: var(--panel-2);
          transition-property: background-color, border-color;
        }
        .motion-demo:hover { background: var(--hover); border-color: var(--hover-border); }
      `})]})},o={render:()=>(0,n.jsx)(`div`,{className:`sb-root`,"data-motion":`reduced`,children:(0,n.jsxs)(`div`,{className:`sb-col`,style:{gap:8},children:[(0,n.jsx)(`p`,{children:`В этом режиме все переходы и анимации выключены.`}),(0,n.jsx)(`p`,{className:`dim`,style:{fontSize:12},children:`Проверь переключателем «Motion» в панели инструментов: кнопки, тултипы и журнал должны остаться читаемыми.`})]})})},s=[`Durations`,`ReducedMotion`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ gap: 12 }}>
      {box("Наведение", 120)}
      {box("Нажатие", 80)}
      <style>{\`
        .motion-demo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 160px;
          height: 44px;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: var(--panel-2);
          transition-property: background-color, border-color;
        }
        .motion-demo:hover { background: var(--hover); border-color: var(--hover-border); }
      \`}</style>
    </div>
  ),
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-root" data-motion="reduced">
      <div className="sb-col" style={{ gap: 8 }}>
        <p>В этом режиме все переходы и анимации выключены.</p>
        <p className="dim" style={{ fontSize: 12 }}>
          Проверь переключателем «Motion» в панели инструментов: кнопки, тултипы и журнал должны остаться читаемыми.
        </p>
      </div>
    </div>
  ),
}`,...o.parameters?.docs?.source}}}})))()}c();export{a as Durations,o as ReducedMotion,s as __namedExportsOrder,r as default};