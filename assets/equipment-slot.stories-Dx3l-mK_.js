import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-DPOAaJaL.js";import{n,t as r}from"./equipment-slot-BWTrVrLI.js";var i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i=t(),a=[{slotName:`Оружие`,art:`weapon`},{slotName:`Перчатки`,art:`gloves`},{slotName:`Кольцо`,art:`ring`},{slotName:`Пояс`,art:`belt`},{slotName:`Сапоги`,art:`boots`},{slotName:`Шлем`,art:`helm`},{slotName:`Нагрудник`,art:`chest`},{slotName:`Амулет`,art:`amulet`},{slotName:`Поножи`,art:`legs`},{slotName:`Оберег`,art:`charm`}],o={title:`Components/Equipment slot`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`One of ten gear slots: 56 px, a 2 px rarity border, a 48 px painted silhouette and a 16 px caption line. An empty slot repeats the silhouette at 70% opacity, 30% grayscale and 1.15 brightness behind a dashed frame. The item name lives in the accessible name; the selected state is the gold frame the player sees after a click.`}}},args:{slotName:`Оружие`,itemName:`Меч зари`,rarity:`divine`,art:`weapon`},argTypes:{rarity:{control:`select`,options:[`common`,`solid`,`rare`,`epic`,`legendary`,`divine`]},art:{control:`select`,options:[`weapon`,`chest`,`helm`,`legs`,`gloves`,`boots`,`belt`,`ring`,`amulet`,`charm`]},empty:{control:`boolean`},selected:{control:`boolean`}}},s={},c={args:{empty:!0,itemName:void 0}},l={name:`Selected empty slot`,args:{empty:!0,itemName:void 0,selected:!0}},u={name:`All ten placeholders`,render:()=>(0,i.jsx)(`div`,{className:`sb-row`,style:{gap:0},children:a.map(e=>(0,i.jsx)(r,{slotName:e.slotName,art:e.art,empty:!0},e.slotName))})},d={render:()=>(0,i.jsx)(`div`,{className:`sb-row`,style:{gap:0},children:[`common`,`solid`,`rare`,`epic`,`legendary`,`divine`].map(e=>(0,i.jsx)(r,{slotName:`Слот`,itemName:`Предмет`,rarity:e,art:`weapon`},e))})},f={render:()=>(0,i.jsxs)(`div`,{className:`sb-row`,style:{gap:0},children:[(0,i.jsx)(r,{slotName:`Оружие`,itemName:`Меч железный`,rarity:`common`,art:`weapon`}),(0,i.jsx)(r,{slotName:`Нагрудник`,itemName:`Кольчуга`,rarity:`solid`,art:`chest`}),(0,i.jsx)(r,{slotName:`Шлем`,itemName:`Шапка`,rarity:`rare`,art:`helm`}),(0,i.jsx)(r,{slotName:`Оберег`,empty:!0,art:`charm`}),(0,i.jsx)(r,{slotName:`Перчатки`,itemName:`Рукавицы`,rarity:`epic`,art:`gloves`})]})},p=[`Filled`,`Empty`,`Selected`,`PlaceholderArt`,`Rarities`,`PaperDoll`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { empty: true, itemName: undefined } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Selected empty slot",
  args: { empty: true, itemName: undefined, selected: true },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "All ten placeholders",
  render: () => (
    <div className="sb-row" style={{ gap: 0 }}>
      {SLOTS.map((slot) => (
        <EquipmentSlot key={slot.slotName} slotName={slot.slotName} art={slot.art} empty />
      ))}
    </div>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row" style={{ gap: 0 }}>
      {(["common", "solid", "rare", "epic", "legendary", "divine"] as Rarity[]).map((rarity) => (
        <EquipmentSlot key={rarity} slotName="Слот" itemName="Предмет" rarity={rarity} art="weapon" />
      ))}
    </div>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row" style={{ gap: 0 }}>
      <EquipmentSlot slotName="Оружие" itemName="Меч железный" rarity="common" art="weapon" />
      <EquipmentSlot slotName="Нагрудник" itemName="Кольчуга" rarity="solid" art="chest" />
      <EquipmentSlot slotName="Шлем" itemName="Шапка" rarity="rare" art="helm" />
      <EquipmentSlot slotName="Оберег" empty art="charm" />
      <EquipmentSlot slotName="Перчатки" itemName="Рукавицы" rarity="epic" art="gloves" />
    </div>
  ),
}`,...f.parameters?.docs?.source}}}})))()}m();export{c as Empty,s as Filled,f as PaperDoll,u as PlaceholderArt,d as Rarities,l as Selected,p as __namedExportsOrder,o as default};