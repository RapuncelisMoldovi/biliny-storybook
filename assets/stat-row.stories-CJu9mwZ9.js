import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-BkwZ5leC.js";import{n,t as r}from"./stat-row-D2S_9YmN.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{n(),i=t(),a={title:`Components/Stat row`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`One stat with the prototype mark, its effect, its class profile, its value and the point stepper. 44 px tall, name 88, value 28. The row never decides what a point does — it reports an intent upward.`}}},decorators:[e=>(0,i.jsx)(`div`,{style:{width:592},children:(0,i.jsx)(e,{})})],args:{name:`Сила`,description:`+2% к урону за очко, Ратнику +7%`,profile:`Ратник`,value:10,icon:`str`,allocated:`+2`},argTypes:{icon:{control:`select`,options:[`str`,`agi`,`mind`,`will`,`vit`]}}},o={},s={args:{profile:void 0}},c={args:{maxed:!0}},l={render:()=>(0,i.jsxs)(`div`,{className:`sb-col`,style:{width:592,gap:8},children:[(0,i.jsx)(r,{name:`Сила`,description:`+2% к урону за очко, Ратнику +7%`,profile:`Ратник`,value:10,icon:`str`,allocated:`+2`}),(0,i.jsx)(r,{name:`Ловкость`,description:`крит и уклонение`,profile:`Стрелец, Пластун`,profilePrefix:!1,value:5,icon:`agi`}),(0,i.jsx)(r,{name:`Разум`,description:`Дух и урон магии`,profile:`Волхв`,profilePrefix:!1,value:5,icon:`mind`}),(0,i.jsx)(r,{name:`Воля`,description:`магрезист и Дух`,profile:`любому классу`,profilePrefix:!1,value:5,icon:`will`}),(0,i.jsx)(r,{name:`Живучесть`,description:`+7 здоровья за очко`,profile:`любому классу`,profilePrefix:!1,value:10,icon:`vit`,allocated:`+2`})]})},u=[`Default`,`WithoutProfile`,`NoPointsLeft`,`AllStats`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { profile: undefined } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { maxed: true } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col" style={{ width: 592, gap: 8 }}>
      <StatRow name="Сила" description="+2% к урону за очко, Ратнику +7%" profile="Ратник" value={10} icon="str" allocated="+2" />
      <StatRow name="Ловкость" description="крит и уклонение" profile="Стрелец, Пластун" profilePrefix={false} value={5} icon="agi" />
      <StatRow name="Разум" description="Дух и урон магии" profile="Волхв" profilePrefix={false} value={5} icon="mind" />
      <StatRow name="Воля" description="магрезист и Дух" profile="любому классу" profilePrefix={false} value={5} icon="will" />
      <StatRow
        name="Живучесть"
        description="+7 здоровья за очко"
        profile="любому классу"
        profilePrefix={false}
        value={10}
        icon="vit"
        allocated="+2"
      />
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as AllStats,o as Default,c as NoPointsLeft,s as WithoutProfile,u as __namedExportsOrder,a as default};