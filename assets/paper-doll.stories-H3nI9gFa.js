import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./paper-doll-CZEf8mmm.js";var r,i,a,o,s,c,l;function u(){return(u=e((()=>{t(),r=[{slotName:`Оружие`,itemName:`Меч железный`,rarity:`common`,art:`weapon`},{slotName:`Перчатки`,itemName:`Рукавицы`,rarity:`common`,art:`gloves`},{slotName:`Кольцо`,itemName:`Кольцо`,rarity:`common`,art:`ring`},{slotName:`Пояс`,itemName:`Пояс`,rarity:`common`,art:`belt`},{slotName:`Сапоги`,itemName:`Сапоги`,rarity:`common`,art:`boots`}],i=[{slotName:`Шлем`,itemName:`Шапка`,rarity:`common`,art:`helm`},{slotName:`Нагрудник`,itemName:`Кольчуга`,rarity:`solid`,art:`chest`},{slotName:`Амулет`,itemName:`Оберег`,rarity:`rare`,art:`amulet`},{slotName:`Поножи`,itemName:`Ноговицы`,rarity:`common`,art:`legs`},{slotName:`Оберег`,itemName:`Оберег-клык`,rarity:`legendary`,art:`charm`}],a={title:`Patterns/Paper doll`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Ten equipment slots and the 264×392 painted portrait between them. Empty slots repeat the silhouette dimmed behind a dashed frame and keep the caption, so the player can see what is missing without hovering.`}}},args:{name:`Ведагор`,cls:`Ратник`,level:5,left:r,right:i}},o={},s={name:`Divine relic`,args:{left:r.map(e=>e.slotName===`Оружие`?{...e,itemName:`Меч зари`,rarity:`divine`}:e)}},c={args:{left:r.map(e=>({...e,empty:!0,itemName:void 0,rarity:void 0})),right:i.map(e=>({...e,empty:!0,itemName:void 0,rarity:void 0}))}},l=[`Geared`,`DivineRelic`,`Empty`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Divine relic",
  args: {
    left: left.map((slot) =>
      slot.slotName === "Оружие" ? { ...slot, itemName: "Меч зари", rarity: "divine" as const } : slot,
    ),
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    left: left.map((slot) => ({ ...slot, empty: true, itemName: undefined, rarity: undefined })),
    right: right.map((slot) => ({ ...slot, empty: true, itemName: undefined, rarity: undefined })),
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{s as DivineRelic,c as Empty,o as Geared,l as __namedExportsOrder,a as default};