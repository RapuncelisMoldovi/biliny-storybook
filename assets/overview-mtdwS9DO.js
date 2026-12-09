import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{k as t}from"./iframe-DPOAaJaL.js";import{T as n,a as r,o as i,w as a}from"./blocks-CyGZp5j4.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Foundations/Overview`}),`
`,(0,c.jsx)(t.h1,{id:`былины--storybook`,children:`Былины · Storybook`}),`
`,(0,c.jsx)(t.p,{children:`The single browsable reference for the visual language of «Былины». Every colour, size, state and screen lives here;
if a screen and this gallery disagree, one of them is wrong and the build should say which.`}),`
`,(0,c.jsx)(t.h2,{id:`how-to-read-it`,children:`How to read it`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Foundations`}),` — the rules: colour, type, spacing, rarity, motion, icons. Read these before building a screen.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Components`}),` — one page per component, with props, states, do/don't and accessibility notes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Patterns`}),` — compositions of components: top bar, rail, enemy card, bag, paper doll.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Screens`}),` — the real 1440×900 screens, with their loading, empty and error states.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`the-canvas`,children:`The canvas`}),`
`,(0,c.jsx)(t.p,{children:`Screens are authored at exactly 1440×900 and scaled to fit the frame. Supported widths are 1280–1440; a phone is a
later pass. Content never exceeds 1440.`}),`
`,(0,c.jsx)(t.h2,{id:`the-toolbar-switches`,children:`The toolbar switches`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Motion`}),` — switches every transition and animation off, proving the reduced-motion path.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Art slots`}),` — outlines every illustration slot and prints its id and size.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Grid`}),` — overlays the 4 px spacing grid.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`the-non-negotiables`,children:`The non-negotiables`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Tokens only: no colour, size or shadow outside `,(0,c.jsx)(t.code,{children:`src/tokens/tokens.json`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`The 4 px grid: every padding, margin, gap and offset is a multiple of 4.`}),`
`,(0,c.jsx)(t.li,{children:`Russian for every player-facing string; English for code and docs.`}),`
`,(0,c.jsx)(t.li,{children:`Nothing computes game state. Values arrive as props or fixtures and are rendered.`}),`
`,(0,c.jsx)(t.li,{children:`Every interactive element is a real button or link, reachable by keyboard, with a visible focus ring.`}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),a(),i()})))()}l();export{s as default};