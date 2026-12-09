import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-CBAxYM10.js";import{T as n,a as r,o as i,w as a}from"./blocks-CPbgTLeo.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Contributing/Adding a component`}),`
`,(0,c.jsx)(t.h1,{id:`adding-a-component`,children:`Adding a component`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Create `,(0,c.jsx)(t.code,{children:`src/components/<kebab-name>/`}),` with `,(0,c.jsx)(t.code,{children:`<kebab-name>.tsx`}),`, `,(0,c.jsx)(t.code,{children:`<kebab-name>.css`}),`, `,(0,c.jsx)(t.code,{children:`<kebab-name>.stories.tsx`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`The component takes props only. No fetching, no timers, no game state.`}),`
`,(0,c.jsx)(t.li,{children:`Import the CSS from the component; use tokens, never raw values.`}),`
`,(0,c.jsx)(t.li,{children:`Write one story per meaningful state, plus a matrix where the props combine.`}),`
`,(0,c.jsxs)(t.li,{children:[`Run `,(0,c.jsx)(t.code,{children:`node tools/check-tokens.mjs`}),`, `,(0,c.jsx)(t.code,{children:`node tools/check-spacing.mjs`}),`, `,(0,c.jsx)(t.code,{children:`node tools/check-stories.mjs`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Add the component to `,(0,c.jsx)(t.code,{children:`README.md`}),` and, if it encodes a rule, to `,(0,c.jsx)(t.code,{children:`Foundations`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`conventions`,children:`Conventions`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Story titles: `,(0,c.jsx)(t.code,{children:`Components/Button`}),`, `,(0,c.jsx)(t.code,{children:`Patterns/Top bar`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Story names state the situation: `,(0,c.jsx)(t.code,{children:`Disabled — not enough silver`}),`, not `,(0,c.jsx)(t.code,{children:`Story2`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`args`}),` over `,(0,c.jsx)(t.code,{children:`render`}),`; `,(0,c.jsx)(t.code,{children:`render`}),` only for matrices and composite stories.`]}),`
`,(0,c.jsx)(t.li,{children:`Descriptions and prop docs in English; player-facing copy in Russian.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`tags: ["autodocs"]`}),` on every meta.`]}),`
`,(0,c.jsxs)(t.li,{children:[`The gallery is components and patterns only. Do not add `,(0,c.jsx)(t.code,{children:`Screens/*`}),`; working screens live in the
game repository's `,(0,c.jsx)(t.code,{children:`mockups/`}),` and client.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`definition-of-done`,children:`Definition of done`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Stories cover default, hover, focus, disabled and the edge case that matters.`}),`
`,(0,c.jsx)(t.li,{children:`The a11y panel is clean; the keyboard path works without a mouse.`}),`
`,(0,c.jsx)(t.li,{children:`The 4 px grid and the palette checks pass.`}),`
`,(0,c.jsx)(t.li,{children:`The component and its pattern stories render at their real size without clipping.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),a(),i()})))()}l();export{s as default};