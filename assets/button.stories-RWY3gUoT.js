import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-B2aLJ_f9.js";import{n,t as r}from"./button-ByOfYqKv.js";var i,a,o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i=t(),a={title:`Components/Button`,component:r,parameters:{docs:{description:{component:"The workhorse action. Three fixed heights (32 / 44 / 52), five variants, one radius. With `href` it renders a real anchor, so Ctrl-click and middle-click survive; everything else is a native button. One `primary` per view; `gold` is reserved for the ultimate; a disabled button keeps its label."}}},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`Fixed height: 32, 44 or 52.`},variant:{control:`select`,options:[`default`,`primary`,`gold`,`blue`,`ghost`],description:`Default is the workhorse; primary is the single main action.`},disabled:{control:`boolean`},pending:{control:`boolean`,description:`Async action in flight; keeps focus, blocks the pointer.`},wide:{control:`boolean`}},args:{children:`В бой`,size:`md`,variant:`default`},tags:[`autodocs`]},o=e=>(0,i.jsx)(`div`,{className:`sb-row`,children:e}),s={},c={render:()=>o((0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{size:`sm`,children:`Малое S`}),(0,i.jsx)(r,{size:`md`,children:`Среднее M`}),(0,i.jsx)(r,{size:`lg`,children:`Большое L`})]}))},l={name:`Sizes × variants`,render:()=>{let e=[`primary`,`gold`],t=[`sm`,`md`,`lg`];return(0,i.jsx)(`div`,{className:`sb-col`,children:e.map(e=>(0,i.jsx)(`div`,{className:`sb-row`,children:t.map(t=>(0,i.jsxs)(r,{variant:e,size:t,children:[t,` `,e]},t))},e))})}},u={render:()=>o((0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{children:`Обычная`}),(0,i.jsx)(r,{variant:`primary`,children:`Главная`}),(0,i.jsx)(r,{variant:`gold`,children:`Ультимативная`}),(0,i.jsx)(r,{variant:`blue`,children:`Молитва`}),(0,i.jsx)(r,{variant:`ghost`,children:`Тихая`})]}))},d={render:()=>o((0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{children:`Обычное`}),(0,i.jsx)(r,{className:`is-hover`,children:`Наведение`}),(0,i.jsx)(r,{className:`is-focus`,children:`Фокус`}),(0,i.jsx)(r,{disabled:!0,children:`Недоступно`}),(0,i.jsx)(r,{pending:!0,"aria-label":`Сохраняется`,children:`Сохраняется`})]}))},f={render:()=>o((0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{icon:`⚔`,children:`В бой`}),(0,i.jsx)(r,{variant:`primary`,icon:`✦`,children:`Надеть`}),(0,i.jsx)(r,{"aria-label":`Назад`,icon:`←`})]}))},p={render:()=>(0,i.jsxs)(`div`,{className:`sb-col sb-col--320`,children:[(0,i.jsx)(r,{wide:!0,children:`Лист героя`}),(0,i.jsx)(r,{variant:`primary`,wide:!0,children:`Идти · 1 сила`}),(0,i.jsx)(r,{children:`Обычная`})]})},m={render:()=>o((0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(r,{href:`#hero`,onClick:e=>e.preventDefault(),children:`Лист героя`}),(0,i.jsx)(r,{variant:`ghost`,href:`#travel`,onClick:e=>e.preventDefault(),children:`Назад на карту`})]}))},h={render:()=>(0,i.jsx)(`div`,{className:`sb-col`,children:[`sm`,`md`,`lg`].map(e=>(0,i.jsx)(`div`,{className:`sb-row`,children:[`default`,`primary`,`gold`,`blue`,`ghost`].map(t=>(0,i.jsxs)(r,{size:e,variant:t,children:[e,` · `,t]},t))},e))})},g=[`Default`,`Sizes`,`SizesAndVariants`,`Variants`,`States`,`WithIcon`,`Width`,`Link`,`Matrix`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => row(
    <>
      <Button size="sm">Малое S</Button>
      <Button size="md">Среднее M</Button>
      <Button size="lg">Большое L</Button>
    </>,
  ),
}`,...c.parameters?.docs?.source},description:{story:`S 32 · M 44 · L 52. Height is fixed; padding and font step with it.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Sizes × variants",
  render: () => {
    const variants = ["primary", "gold"] as const;
    const sizes = ["sm", "md", "lg"] as const;
    return (
      <div className="sb-col">
        {variants.map((variant) => (
          <div className="sb-row" key={variant}>
            {sizes.map((size) => (
              <Button key={size} variant={variant} size={size}>
                {size} {variant}
              </Button>
            ))}
          </div>
        ))}
      </div>
    );
  },
}`,...l.parameters?.docs?.source},description:{story:`Every size works with every variant. Two variants at three sizes, as a sanity check.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => row(
    <>
      <Button>Обычная</Button>
      <Button variant="primary">Главная</Button>
      <Button variant="gold">Ультимативная</Button>
      <Button variant="blue">Молитва</Button>
      <Button variant="ghost">Тихая</Button>
    </>,
  ),
}`,...u.parameters?.docs?.source},description:{story:`Default is the workhorse; primary is the single main action; gold marks the ultimate; blue marks a prayer; ghost is quiet.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => row(
    <>
      <Button>Обычное</Button>
      <Button className="is-hover">Наведение</Button>
      <Button className="is-focus">Фокус</Button>
      <Button disabled>Недоступно</Button>
      <Button pending aria-label="Сохраняется">
        Сохраняется
      </Button>
    </>,
  ),
}`,...d.parameters?.docs?.source},description:{story:`Hover and press are live; focus, disabled and pending are frozen here so they can be reviewed.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => row(
    <>
      <Button icon="⚔">В бой</Button>
      <Button variant="primary" icon="✦">
        Надеть
      </Button>
      <Button aria-label="Назад" icon="←" />
    </>,
  ),
}`,...f.parameters?.docs?.source},description:{story:`A 16 px icon sits 8 px before the label; an icon-only button needs an aria-label.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col sb-col--320">
      <Button wide>Лист героя</Button>
      <Button variant="primary" wide>
        Идти · 1 сила
      </Button>
      <Button>Обычная</Button>
    </div>
  ),
}`,...p.parameters?.docs?.source},description:{story:`Wide fills its container; the default hugs its label.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => row(
    <>
      <Button href="#hero" onClick={(event) => event.preventDefault()}>
        Лист героя
      </Button>
      <Button variant="ghost" href="#travel" onClick={(event) => event.preventDefault()}>
        Назад на карту
      </Button>
    </>,
  ),
}`,...m.parameters?.docs?.source},description:{story:`Navigation renders a real anchor, so Ctrl-click and middle-click keep working.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="sb-col">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div className="sb-row" key={size}>
          {(["default", "primary", "gold", "blue", "ghost"] as const).map((variant) => (
            <Button key={variant} size={size} variant={variant}>
              {size} · {variant}
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`The full 3 × 5 matrix in one frame — the only story that needs a custom render.`,...h.parameters?.docs?.description}}}})))()}_();export{s as Default,m as Link,h as Matrix,c as Sizes,l as SizesAndVariants,d as States,u as Variants,p as Width,f as WithIcon,g as __namedExportsOrder,a as default};