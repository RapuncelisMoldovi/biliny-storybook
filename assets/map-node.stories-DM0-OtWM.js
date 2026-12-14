import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-CHHEwPoI.js";import{a as n,r,t as i}from"./map-node-D_nNFfV1.js";import{n as a,t as o}from"./map-BDZ51ovI.js";function s({children:e}){return(0,c.jsx)(`div`,{style:{position:`relative`,width:i.w,height:i.h+40,flex:`none`},children:e})}var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{a(),n(),c=t(),l={title:`Components/Map node`,component:r,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:`One destination of the Заречье hex field: a pointy-top cell carrying its own full-colour picture, masked to the hexagon in CSS, with the name on a plate under it. States match the prototype: open, current (where the hero stands), selected, locked and later. The current cell wears one warm ring that breathes; the selected cell a second light ring with an outer row of dashes, so the choice is never colour alone. The two can sit on one cell. Locked and later cells keep a dashed ring, a drawn lock or diamond, and a dimmed picture; they stay focusable and name the reason.`}}},decorators:[(e,t)=>t.parameters.slot===!1?(0,c.jsx)(e,{}):(0,c.jsx)(s,{children:(0,c.jsx)(e,{})})],args:{name:`Заброшенная весь`,art:o.ves,state:`idle`}},u={},d={args:{name:`Острог`,art:o.ostrog,sub:`ты здесь`,state:`current`}},f={args:{state:`selected`}},p={args:{name:`Острог`,art:o.ostrog,sub:`ты здесь`,state:`current`,selected:!0}},m={args:{name:`Курган`,art:o.kurgan,sub:`6-й уровень`,spoken:`нужен 6-й уровень`,state:`locked`}},h={args:{name:`Часовня`,art:o.chasovnya,sub:`позже`,state:`later`}},g={args:{name:`Тихий бор`,art:o.bor,raised:!0}},_={parameters:{slot:!1},render:()=>(0,c.jsxs)(`div`,{className:`sb-row`,style:{alignItems:`flex-start`,gap:48},children:[(0,c.jsx)(s,{children:(0,c.jsx)(r,{name:`Тихий бор`,art:o.bor})}),(0,c.jsx)(s,{children:(0,c.jsx)(r,{name:`Острог`,art:o.ostrog,sub:`ты здесь`,state:`current`})}),(0,c.jsx)(s,{children:(0,c.jsx)(r,{name:`Заброшенная весь`,art:o.ves,state:`selected`})}),(0,c.jsx)(s,{children:(0,c.jsx)(r,{name:`Острог`,art:o.ostrog,sub:`ты здесь`,state:`current`,selected:!0})}),(0,c.jsx)(s,{children:(0,c.jsx)(r,{name:`Курган`,art:o.kurgan,sub:`6-й уровень`,spoken:`нужен 6-й уровень`,state:`locked`})}),(0,c.jsx)(s,{children:(0,c.jsx)(r,{name:`Часовня`,art:o.chasovnya,sub:`позже`,state:`later`})}),(0,c.jsx)(s,{children:(0,c.jsx)(r,{name:`Поле`,art:o.pole,sub:`позже`,state:`later`})})]})},v=[`Idle`,`Current`,`Selected`,`CurrentSelected`,`Locked`,`Later`,`Hovered`,`AllStates`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ args: { name: "Острог", art: HEX_ART.ostrog, sub: "ты здесь", state: "current" } }`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { state: "selected" } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { name: "Острог", art: HEX_ART.ostrog, sub: "ты здесь", state: "current", selected: true },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { name: "Курган", art: HEX_ART.kurgan, sub: "6-й уровень", spoken: "нужен 6-й уровень", state: "locked" },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { name: "Часовня", art: HEX_ART.chasovnya, sub: "позже", state: "later" } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { name: "Тихий бор", art: HEX_ART.bor, raised: true } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: { slot: false },
  render: () => (
    <div className="sb-row" style={{ alignItems: "flex-start", gap: 48 }}>
      <Slot>
        <MapNode name="Тихий бор" art={HEX_ART.bor} />
      </Slot>
      <Slot>
        <MapNode name="Острог" art={HEX_ART.ostrog} sub="ты здесь" state="current" />
      </Slot>
      <Slot>
        <MapNode name="Заброшенная весь" art={HEX_ART.ves} state="selected" />
      </Slot>
      <Slot>
        <MapNode name="Острог" art={HEX_ART.ostrog} sub="ты здесь" state="current" selected />
      </Slot>
      <Slot>
        <MapNode name="Курган" art={HEX_ART.kurgan} sub="6-й уровень" spoken="нужен 6-й уровень" state="locked" />
      </Slot>
      <Slot>
        <MapNode name="Часовня" art={HEX_ART.chasovnya} sub="позже" state="later" />
      </Slot>
      <Slot>
        <MapNode name="Поле" art={HEX_ART.pole} sub="позже" state="later" />
      </Slot>
    </div>
  ),
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as AllStates,d as Current,p as CurrentSelected,g as Hovered,u as Idle,h as Later,m as Locked,f as Selected,v as __namedExportsOrder,l as default};