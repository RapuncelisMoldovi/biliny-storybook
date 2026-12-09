# ADR 0003 — Plain CSS in layers, BEM-ish class names

**Status:** accepted · 2026-12-09

## Context

The game mockups are plain CSS with global classes (`.btn`, `.btn.primary`, `.bar.hp`). The gallery
must (a) port them fast, (b) keep the cascade predictable, and (c) avoid adding a CSS-in-JS runtime
or a utility framework for a 15-component system.

## Decision

- One CSS file per component, imported by the component.
- `@layer tokens, base, components, utilities` declared once in `base.css`.
- Class names are BEM-ish: `btn`, `btn--primary`, `btn--sm`, `stat-row__value`.
- Fixed component metrics (heights, radii, bar thickness) are allowed to be off the 4 px grid only
  where the design system names them; spacing properties are not.

## Consequences

- Devtools show a class name that maps to the design-system component table.
- Unlayered component CSS beats layered base styles, so a reset never fights a component.
- No runtime cost, no build plugin, no naming hashing to debug in visual diffs.
