import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-B5s5d5wC.js";import{n,t as r}from"./equipment-slot-DV7QZbQ9.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{n(),i=t(),a={title:`Components/Equipment slot`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`One of ten gear slots: 56 px, a 2 px rarity border, an 8 px shape badge and a 16 px caption line. The item name is never truncated on screen — it lives in the accessible name and the tooltip.`}}},args:{slotName:`Оружие`,itemName:`Меч железный`,rarity:`common`,glyph:`⚔`},argTypes:{rarity:{control:`select`,options:[`common`,`solid`,`rare`,`epic`,`legendary`,`divine`]},empty:{control:`boolean`}}},o={},s={args:{empty:!0,itemName:void 0}},c={render:()=>(0,i.jsx)(`div`,{className:`sb-row`,style:{gap:0},children:[`common`,`solid`,`rare`,`epic`,`legendary`,`divine`].map(e=>(0,i.jsx)(r,{slotName:`Слот`,itemName:`Предмет`,rarity:e,glyph:`◆`},e))})},l={render:()=>(0,i.jsxs)(`div`,{className:`sb-row`,style:{gap:0},children:[(0,i.jsx)(r,{slotName:`Шлем`,itemName:`Шапка`,rarity:`common`,glyph:`▲`}),(0,i.jsx)(r,{slotName:`Доспех`,itemName:`Кольчуга`,rarity:`solid`,glyph:`▣`}),(0,i.jsx)(r,{slotName:`Оружие`,itemName:`Меч железный`,rarity:`rare`,glyph:`⚔`}),(0,i.jsx)(r,{slotName:`Щит`,empty:!0}),(0,i.jsx)(r,{slotName:`Перчатки`,itemName:`Рукавицы`,rarity:`common`,glyph:`✋`})]})},u=[`Filled`,`Empty`,`Rarities`,`PaperDoll`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { empty: true, itemName: undefined } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row" style={{ gap: 0 }}>
      {(["common", "solid", "rare", "epic", "legendary", "divine"] as Rarity[]).map((rarity) => (
        <EquipmentSlot key={rarity} slotName="Слот" itemName="Предмет" rarity={rarity} glyph="◆" />
      ))}
    </div>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row" style={{ gap: 0 }}>
      <EquipmentSlot slotName="Шлем" itemName="Шапка" rarity="common" glyph="▲" />
      <EquipmentSlot slotName="Доспех" itemName="Кольчуга" rarity="solid" glyph="▣" />
      <EquipmentSlot slotName="Оружие" itemName="Меч железный" rarity="rare" glyph="⚔" />
      <EquipmentSlot slotName="Щит" empty />
      <EquipmentSlot slotName="Перчатки" itemName="Рукавицы" rarity="common" glyph="✋" />
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{s as Empty,o as Filled,l as PaperDoll,c as Rarities,u as __namedExportsOrder,a as default};