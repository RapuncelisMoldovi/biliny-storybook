import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./paper-doll-D43jZHtU.js";var r,i,a,o,s,c,l;function u(){return(u=e((()=>{t(),r=[{slotName:`Шлем`,itemName:`Шапка`,rarity:`common`,glyph:`▲`},{slotName:`Доспех`,itemName:`Кольчуга`,rarity:`solid`,glyph:`▣`},{slotName:`Перчатки`,itemName:`Рукавицы`,rarity:`common`,glyph:`✋`},{slotName:`Поножи`,itemName:`Ноговицы`,rarity:`common`,glyph:`Ⅱ`},{slotName:`Сапоги`,itemName:`Сапоги`,rarity:`rare`,glyph:`▽`}],i=[{slotName:`Оружие`,itemName:`Меч железный`,rarity:`common`,glyph:`⚔`},{slotName:`Щит`,empty:!0},{slotName:`Амулет`,itemName:`Оберег`,rarity:`epic`,glyph:`◈`},{slotName:`Плащ`,itemName:`Плащ`,rarity:`common`,glyph:`◤`},{slotName:`Кольцо`,empty:!0}],a={title:`Patterns/Paper doll`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Ten equipment slots and the portrait between them. Empty slots keep the caption and the dashed border, so the player can see what is missing without hovering.`}}},args:{name:`Ведагор`,cls:`Ратник`,level:5,left:r,right:i}},o={},s={name:`Divine relic`,args:{right:i.map(e=>e.slotName===`Амулет`?{...e,itemName:`Оберег Сварога`,rarity:`divine`}:e)}},c={args:{left:r.map(e=>({...e,empty:!0,itemName:void 0})),right:i.map(e=>({...e,empty:!0,itemName:void 0}))}},l=[`Geared`,`DivineRelic`,`Empty`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Divine relic",
  args: {
    right: right.map((slot) =>
      slot.slotName === "Амулет"
        ? { ...slot, itemName: "Оберег Сварога", rarity: "divine" as const }
        : slot,
    ),
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    left: left.map((slot) => ({ ...slot, empty: true, itemName: undefined })),
    right: right.map((slot) => ({ ...slot, empty: true, itemName: undefined })),
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{s as DivineRelic,c as Empty,o as Geared,l as __namedExportsOrder,a as default};