import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-BLoR2l3S.js";import{n,t as r}from"./filter-chip-DZ3g3Ago.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{n(),i=t(),a={title:`Components/Filter chip`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:"A bag category filter. It is a toggle button with `aria-pressed`, not a link; the count tells the player whether the filter will show anything before they press it."}}},args:{children:`Оружие`,pressed:!0,count:7}},o={},s={args:{pressed:!1}},c={render:()=>(0,i.jsxs)(`div`,{className:`sb-row`,children:[(0,i.jsx)(r,{pressed:!0,children:`Всё`}),(0,i.jsx)(r,{children:`Оружие`}),(0,i.jsx)(r,{children:`Броня`}),(0,i.jsx)(r,{children:`Зелья`}),(0,i.jsx)(r,{count:0,children:`Прочее`})]})},l=[`Active`,`Inactive`,`AllFilters`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { pressed: false } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row">
      <FilterChip pressed>Всё</FilterChip>
      <FilterChip>Оружие</FilterChip>
      <FilterChip>Броня</FilterChip>
      <FilterChip>Зелья</FilterChip>
      <FilterChip count={0}>Прочее</FilterChip>
    </div>
  ),
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Active,c as AllFilters,s as Inactive,l as __namedExportsOrder,a as default};