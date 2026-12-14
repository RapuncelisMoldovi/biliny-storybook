import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-0fubBRUu.js";import{n,t as r}from"./button-DV0-pFtj.js";import{n as i,r as a}from"./icon-BrW4ahbm.js";function o({outcome:e,subtitle:t,rows:n,loot:a=[],lootCards:o=[],levelUp:l=!1,onEquipLoot:u,onContinue:d}){let f=c[e];return(0,s.jsxs)(`section`,{className:`results`,"aria-label":f.aria,children:[(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`h2`,{children:f.heading}),t?(0,s.jsx)(`p`,{className:`muted results__subtitle`,children:t}):null]}),l?(0,s.jsx)(`p`,{className:`stat-block__free`,children:`Новый уровень! Свободных очков: 1`}):null,(0,s.jsx)(`div`,{className:`results__rows`,children:n.map(e=>(0,s.jsxs)(`div`,{className:`results__row`,children:[(0,s.jsxs)(`span`,{className:`muted results__label`,children:[e.icon?(0,s.jsx)(i,{name:e.icon,size:20}):null,e.label]}),(0,s.jsx)(`span`,{className:`num`,children:e.value})]},e.label))}),o.length?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`div`,{className:`cap`,children:`Добыча (уже в мешке)`}),(0,s.jsx)(`div`,{className:`results__loot-grid`,children:o.map(e=>(0,s.jsxs)(`div`,{className:`results__loot-card`,children:[(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`div`,{className:`results__loot-name`,children:e.name}),(0,s.jsx)(`div`,{className:`dim results__loot-meta`,children:e.meta})]}),(0,s.jsx)(r,{size:`sm`,variant:e.equipped?`default`:`gold`,disabled:e.equipped,onClick:()=>u?.(e.id),children:e.equipped?`Надето`:`Надеть`})]},e.id))})]}):a.length?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`div`,{className:`cap`,children:`Добыча`}),(0,s.jsx)(`ul`,{className:`sb-col`,style:{gap:4},children:a.map(e=>(0,s.jsx)(`li`,{children:e},e))})]}):null,(0,s.jsx)(r,{variant:`primary`,size:`lg`,onClick:d,children:f.button})]})}var s,c;function l(){return(l=e((()=>{n(),a(),s=t(),c={win:{heading:`Вылазка окончена`,button:`Вернуться на карту`,aria:`Итоги вылазки`},loss:{heading:`Ты пал`,button:`Вернуться на карту`,aria:`Поражение`},fled:{heading:`Отход с тропы`,button:`Вернуться на карту`,aria:`Отход`},cap:{heading:`Бой оборван на 25-м раунде`,button:`Вернуться на карту`,aria:`Лимит раундов`}}})))()}var u,d,f,p,m,h,g;function _(){return(_=e((()=>{l(),u={title:`Patterns/Results summary`,component:o,tags:[`autodocs`],parameters:{docs:{description:{component:"The expedition result for all four server outcomes (`complete`, `loss`, `fled`, `cap`): experience, silver, loot ready to equip from the bag, and return to the map."}}},args:{outcome:`win`,subtitle:`Все три схватки выиграны. Начислен полный бонус локации.`,rows:[{label:`Опыт`,value:`+120`},{label:`Сребреники`,value:`+95`},{label:`Убито`,value:`3 / 3`}],lootCards:[{id:`axe`,name:`Топор тяжёлый`,meta:`Оружие · +15% к урону`,equipped:!1},{id:`belt`,name:`Пояс верёвочный`,meta:`Пояс · 1 броня`,equipped:!0}]}},d={},f={args:{levelUp:!0}},p={args:{outcome:`loss`,subtitle:`Вылазка прервана; 10% добытого опыта и уже снятое сребро сохранились.`,rows:[{label:`Опыт`,value:`+30`},{label:`Сребреники`,value:`+25`},{label:`Убито`,value:`1 / 3`}],lootCards:[],loot:[]}},m={args:{outcome:`fled`,subtitle:`Ты ушёл живым до конца цепочки: награда за пройденных врагов осталась при тебе.`,rows:[{label:`Опыт`,value:`+45`},{label:`Сребреники`,value:`+25`},{label:`Убито`,value:`2 / 3`}],lootCards:[{id:`dagger`,name:`Нож костяной`,meta:`Оружие · +5% к урону`,equipped:!1}]}},h={args:{outcome:`cap`,subtitle:`Ничья по лимиту 25 раундов: силы не вернулись, награда начислена только за прошлые бои.`,rows:[{label:`Опыт`,value:`+25`},{label:`Сребреники`,value:`+15`},{label:`Убито`,value:`1 / 3`}],lootCards:[]}},g=[`Win`,`LevelUp`,`Loss`,`Fled`,`RoundCap`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { levelUp: true } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    outcome: "loss",
    subtitle: "Вылазка прервана; 10% добытого опыта и уже снятое сребро сохранились.",
    rows: [
      { label: "Опыт", value: "+30" },
      { label: "Сребреники", value: "+25" },
      { label: "Убито", value: "1 / 3" },
    ],
    lootCards: [],
    loot: [],
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    outcome: "fled",
    subtitle: "Ты ушёл живым до конца цепочки: награда за пройденных врагов осталась при тебе.",
    rows: [
      { label: "Опыт", value: "+45" },
      { label: "Сребреники", value: "+25" },
      { label: "Убито", value: "2 / 3" },
    ],
    lootCards: [{ id: "dagger", name: "Нож костяной", meta: "Оружие · +5% к урону", equipped: false }],
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    outcome: "cap",
    subtitle: "Ничья по лимиту 25 раундов: силы не вернулись, награда начислена только за прошлые бои.",
    rows: [
      { label: "Опыт", value: "+25" },
      { label: "Сребреники", value: "+15" },
      { label: "Убито", value: "1 / 3" },
    ],
    lootCards: [],
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as Fled,f as LevelUp,p as Loss,h as RoundCap,d as Win,g as __namedExportsOrder,u as default};