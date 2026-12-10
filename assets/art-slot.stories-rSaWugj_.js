import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-Bf3XHzkz.js";import{n,t as r}from"./hero-BnPSTlYO.js";import{n as i,t as a}from"./art-slot-DkTjz1hq.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o=t(),s={title:`Components/Art slot`,component:a,tags:[`autodocs`],parameters:{docs:{description:{component:"Every illustration lands in a named slot with a fixed size and a safe zone. With `src` the slot shows the real illustration; without it the placeholder prints the id and the size so a missing asset is obvious in review."}}},args:{id:`class_ratnik`,width:264,height:392,label:`Портрет героя`,src:r.full}},c={},l={args:{id:`class_ratnik`,width:264,height:392,label:void 0,src:void 0}},u={render:()=>(0,o.jsxs)(`div`,{className:`sb-row`,children:[(0,o.jsx)(a,{id:`portrait_ratnik`,width:104,height:104,src:r.portrait,label:`Портрет героя`}),(0,o.jsx)(a,{id:`enemy_upyr`,width:360,height:300,className:`art-slot--enemy`}),(0,o.jsx)(a,{id:`loc_ves`,width:320,height:180})]})},d={render:()=>(0,o.jsx)(`div`,{className:`sb-root`,"data-slots":`on`,style:{padding:16},children:(0,o.jsx)(a,{id:`class_ratnik`,width:264,height:392,src:r.full})})},f=[`Portrait`,`Placeholder`,`Sizes`,`Outlined`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { id: "class_ratnik", width: 264, height: 392, label: undefined, src: undefined },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row">
      <ArtSlot id="portrait_ratnik" width={104} height={104} src={HERO_ART.portrait} label="Портрет героя" />
      <ArtSlot id="enemy_upyr" width={360} height={300} className="art-slot--enemy" />
      <ArtSlot id="loc_ves" width={320} height={180} />
    </div>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-root" data-slots="on" style={{ padding: 16 }}>
      <ArtSlot id="class_ratnik" width={264} height={392} src={HERO_ART.full} />
    </div>
  ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Outlined,l as Placeholder,c as Portrait,u as Sizes,f as __namedExportsOrder,s as default};