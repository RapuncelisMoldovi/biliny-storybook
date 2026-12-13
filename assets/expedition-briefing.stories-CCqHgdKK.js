import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-Ce9K-m5b.js";import{n,t as r}from"./button-qNAMaHd6.js";import{n as i,t as a}from"./chip-D-ZF5SV-.js";import{n as o,t as s}from"./knot-divider-BFPnBLmb.js";import{n as c,t as l}from"./panel-aGpjzMIX.js";import{i as u,n as d,r as f,t as p}from"./ves-DeXipcPv.js";function m({locationName:e,levelBand:t,description:n,art:i,fights:o,entryCost:c,forces:u,bonusLabel:d,potionsCount:f,onStart:p,onBack:m}){let _=u.value>=c;return(0,h.jsxs)(`div`,{className:`briefing`,children:[(0,h.jsxs)(l,{className:`briefing__main`,label:`Маршрут вылазки`,children:[(0,h.jsxs)(`div`,{className:`briefing__head`,children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{className:`briefing__kicker`,children:t}),(0,h.jsx)(`h1`,{children:e}),(0,h.jsx)(`p`,{className:`briefing__desc`,children:n})]}),i?(0,h.jsx)(`img`,{src:i,alt:e,className:`briefing__thumb`}):null]}),(0,h.jsx)(s,{}),(0,h.jsxs)(`div`,{className:`briefing__subhead`,children:[(0,h.jsx)(`h2`,{children:`Три схватки по порядку`}),(0,h.jsx)(`span`,{className:`briefing__subnote`,children:`Сложность и повадки не скрыты`})]}),(0,h.jsx)(`div`,{className:`briefing__fights`,children:o.map((e,t)=>(0,h.jsxs)(`article`,{className:`briefing-fight`,children:[(0,h.jsxs)(`div`,{className:`briefing-fight__top`,children:[(0,h.jsxs)(`span`,{className:`briefing-fight__index`,children:[`Схватка `,t+1]}),(0,h.jsx)(a,{tone:g[e.role],children:e.role})]}),(0,h.jsx)(`strong`,{className:`briefing-fight__name`,children:e.name}),(0,h.jsxs)(`span`,{className:`briefing-fight__stats num`,children:[e.hp,` ХП · урон `,e.damage,` (`,e.damageType,`)`]}),(0,h.jsx)(`div`,{className:`briefing-fight__habits`,children:e.habits.map((t,n)=>(0,h.jsx)(a,{children:t},`${e.id}-${n}`))})]},e.id))})]}),(0,h.jsxs)(l,{className:`briefing__aside`,label:`Условия вылазки`,children:[(0,h.jsx)(`h2`,{children:`Подготовка к вылазке`}),(0,h.jsxs)(`div`,{className:`briefing__facts`,children:[(0,h.jsxs)(`div`,{className:`briefing__fact`,children:[(0,h.jsx)(`div`,{className:`briefing__fact-label`,children:`Цена входа`}),(0,h.jsxs)(`div`,{className:`briefing__fact-value briefing__fact-value--gold num`,children:[c,` Сил`]})]}),(0,h.jsxs)(`div`,{className:`briefing__fact`,children:[(0,h.jsx)(`div`,{className:`briefing__fact-label`,children:`Запас Сил`}),(0,h.jsxs)(`div`,{className:`briefing__fact-value num`,children:[u.value,` / `,u.max]})]}),(0,h.jsxs)(`div`,{className:`briefing__fact`,children:[(0,h.jsx)(`div`,{className:`briefing__fact-label`,children:`Бонус за 3 победы`}),(0,h.jsx)(`div`,{className:`briefing__fact-value num`,children:d})]}),(0,h.jsxs)(`div`,{className:`briefing__fact`,children:[(0,h.jsx)(`div`,{className:`briefing__fact-label`,children:`Склянки в дорогу`}),(0,h.jsxs)(`div`,{className:`briefing__fact-value num`,children:[f,` Зелья здоровья`]})]})]}),_?null:(0,h.jsxs)(`div`,{className:`briefing__warning`,role:`status`,children:[`Не хватает Сил: нужно `,c,`, сейчас `,u.value,`. Отдохни или дождись восстановления.`]}),(0,h.jsxs)(`div`,{className:`briefing__actions`,children:[(0,h.jsx)(r,{wide:!0,size:`lg`,variant:`gold`,disabled:!_,onClick:p,children:_?`Начать вылазку (${c} Сил)`:`Недостаточно Сил`}),(0,h.jsx)(r,{wide:!0,onClick:m,children:`Назад на карту`})]})]})]})}var h,g;function _(){return(_=e((()=>{n(),i(),o(),c(),h=t(),g={обычный:`neutral`,элита:`gold`,босс:`blood`}})))()}var v,y,b,x,S;function C(){return(C=e((()=>{p(),f(),_(),v={title:`Patterns/Expedition briefing`,component:m,tags:[`autodocs`],parameters:{layout:`fullscreen`,docs:{description:{component:"Expedition briefing from `prototype/screens/expedition.html`: shows the three enemies in order, open habit sequences, entry cost in Силы, completion bonus, and confirmation gate."}}},args:{locationName:`Заброшенная весь`,levelBand:`Локация · ур. 1–3`,description:`Три боя подряд без выхода. После 1-го и 2-го боя — привал (+15% ХП и +10 Духа).`,art:d,fights:[{id:`upyr`,name:`Упырь`,role:`обычный`,hp:120,damage:6.7,damageType:`физический`,habits:[`Укус`,`Укус`,`Вцепиться (кровь)`]},{id:`pes`,name:`Голодный пёс`,role:`обычный`,hp:101,damage:5.8,damageType:`физический`,habits:[`Укус`,`Рывок (220%, быстр.)`,`Укус`]},{id:`vedma`,name:`Ведьма-знахарка`,role:`элита`,hp:136,damage:13.8,damageType:`магия`,habits:[`Порча`,`Отвар (+15% ХП)`,`Огонь (160%)`]}],entryCost:5,forces:{value:14,max:20},bonusLabel:`+30 XP · +40 ср`,potionsCount:3}},y={},b={args:{forces:{value:3,max:20}}},x={args:{locationName:`Княжий курган`,levelBand:`Локация · ур. 7–10`,description:`Последняя вылазка Заречья: древняя дружина и Князь Нави у погребального костра.`,art:u,bonusLabel:`+90 XP · +120 ср`,fights:[{id:`vityaz`,name:`Костяной витязь`,role:`обычный`,hp:136,damage:14.4,damageType:`физический`,habits:[`Тяжёлый удар (150%)`,`Стойка (−50% физ.)`]},{id:`navya`,name:`Навья`,role:`обычный`,hp:153,damage:21.2,damageType:`магия`,habits:[`Порча`,`Взмах (160%)`,`Растворение`]},{id:`knyaz`,name:`Князь Нави`,role:`босс`,hp:327,damage:11.9,damageType:`магия`,habits:[`Рёв (Страх)`,`Удар тьмы (180%)`,`Вихрь (2×90%)`]}]}},S=[`Ready`,`LowForces`,`BossLocation`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { forces: { value: 3, max: 20 } },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    locationName: "Княжий курган",
    levelBand: "Локация · ур. 7–10",
    description: "Последняя вылазка Заречья: древняя дружина и Князь Нави у погребального костра.",
    art: kurganImg,
    bonusLabel: "+90 XP · +120 ср",
    fights: [
      {
        id: "vityaz",
        name: "Костяной витязь",
        role: "обычный",
        hp: 136,
        damage: 14.4,
        damageType: "физический",
        habits: ["Тяжёлый удар (150%)", "Стойка (−50% физ.)"],
      },
      {
        id: "navya",
        name: "Навья",
        role: "обычный",
        hp: 153,
        damage: 21.2,
        damageType: "магия",
        habits: ["Порча", "Взмах (160%)", "Растворение"],
      },
      {
        id: "knyaz",
        name: "Князь Нави",
        role: "босс",
        hp: 327,
        damage: 11.9,
        damageType: "магия",
        habits: ["Рёв (Страх)", "Удар тьмы (180%)", "Вихрь (2×90%)"],
      },
    ],
  },
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as BossLocation,b as LowForces,y as Ready,S as __namedExportsOrder,v as default};