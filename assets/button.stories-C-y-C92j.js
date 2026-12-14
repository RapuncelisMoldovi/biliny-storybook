import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-CHHEwPoI.js";import{n,t as r}from"./button-BCRsuFBB.js";var i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),i=t(),a={title:`Components/Button`,component:r,parameters:{docs:{description:{component:`The two forged buttons from the prototype. Iron (btn-slavic) is the ordinary action. Gold confirms: «Да, подтвердить», «Надеть». Hover lifts the button and runs a metal sheen. A disabled iron button fades to 40%. A disabled gold button fades to 36% and greys out.`}}},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},variant:{control:`inline-radio`,options:[`default`,`gold`,`primary`]},disabled:{control:`boolean`},pending:{control:`boolean`},wide:{control:`boolean`},square:{control:`boolean`},display:{control:`boolean`}},args:{children:`Отмена`,size:`md`,variant:`default`},tags:[`autodocs`]},o=e=>(0,i.jsx)(`div`,{className:`sb-row`,children:e}),s={},c={args:{children:`Да, подтвердить`,variant:`gold`}},l={render:()=>o((0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{children:`Отмена`}),(0,i.jsx)(r,{variant:`gold`,children:`Да, подтвердить`})]}))},u={render:()=>(0,i.jsxs)(`div`,{className:`sb-row`,style:{width:360},children:[(0,i.jsx)(r,{variant:`gold`,size:`lg`,wide:!0,children:`Надеть`}),(0,i.jsx)(r,{size:`lg`,wide:!0,children:`Продать`})]})},d={args:{children:`Путешествие`,display:!0,icon:`◄`}},f={args:{children:`Звук: ВКЛ`,size:`sm`,icon:`🔊`}},p={args:{children:`×`,square:!0,"aria-label":`Закрыть`}},m={render:()=>(0,i.jsx)(`div`,{style:{width:360},children:(0,i.jsx)(r,{wide:!0,icon:`↺`,children:`Сброс характеристик — 1 златник`})})},h={render:()=>o((0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{disabled:!0,children:`Продать выбранное`}),(0,i.jsx)(r,{variant:`gold`,disabled:!0,children:`Продать выбранное`})]}))},g={render:()=>o((0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{className:`is-hover`,children:`Наведение`}),(0,i.jsx)(r,{variant:`gold`,className:`is-hover`,children:`Наведение`}),(0,i.jsx)(r,{className:`is-focus`,children:`Фокус`})]}))},_={args:{children:`Капище ►`,href:`#shrine`,onClick:e=>e.preventDefault()}},v={name:`Disabled and pending links`,render:()=>o((0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{href:`#hero`,disabled:!0,children:`Лист героя`}),(0,i.jsx)(r,{href:`#travel`,pending:!0,children:`Сохраняется`})]}))},y=[`Iron`,`Gold`,`Confirm`,`ItemActions`,`Travel`,`Sound`,`Close`,`Respec`,`Disabled`,`States`,`Link`,`DisabledLink`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { children: "Да, подтвердить", variant: "gold" } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => row(
    <>
      <Button>Отмена</Button>
      <Button variant="gold">Да, подтвердить</Button>
    </>,
  ),
}`,...l.parameters?.docs?.source},description:{story:`The confirm dialog: iron cancels, gold confirms.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-row" style={{ width: 360 }}>
      <Button variant="gold" size="lg" wide>
        Надеть
      </Button>
      <Button size="lg" wide>
        Продать
      </Button>
    </div>
  ),
}`,...u.parameters?.docs?.source},description:{story:`Item card: gold wears the item, iron sells it.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { children: "Путешествие", display: true, icon: "◄" },
}`,...d.parameters?.docs?.source},description:{story:`Header return. Cinzel, wide tracking, an amber mark.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { children: "Звук: ВКЛ", size: "sm", icon: "🔊" },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { children: "×", square: true, "aria-label": "Закрыть" },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ width: 360 }}>
      <Button wide icon="↺">
        Сброс характеристик — 1 златник
      </Button>
    </div>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => row(
    <>
      <Button disabled>Продать выбранное</Button>
      <Button variant="gold" disabled>
        Продать выбранное
      </Button>
    </>,
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => row(
    <>
      <Button className="is-hover">Наведение</Button>
      <Button variant="gold" className="is-hover">
        Наведение
      </Button>
      <Button className="is-focus">Фокус</Button>
    </>,
  ),
}`,...g.parameters?.docs?.source},description:{story:`Frozen hover and focus, so the metal sheen and the gold ring can be reviewed.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Капище ►",
    href: "#shrine",
    onClick: (event) => event.preventDefault(),
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Disabled and pending links",
  render: () => row(
    <>
      <Button href="#hero" disabled>
        Лист героя
      </Button>
      <Button href="#travel" pending>
        Сохраняется
      </Button>
    </>,
  ),
}`,...v.parameters?.docs?.source},description:{story:`A disabled or pending anchor keeps link semantics but is inert: no tab stop, no navigation.`,...v.parameters?.docs?.description}}}})))()}b();export{p as Close,l as Confirm,h as Disabled,v as DisabledLink,c as Gold,s as Iron,u as ItemActions,_ as Link,m as Respec,f as Sound,g as States,d as Travel,y as __namedExportsOrder,a as default};