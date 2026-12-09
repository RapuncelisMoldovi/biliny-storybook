# Contributing

## The loop

```bash
npm run check        # palette, 4 px grid, stories, fixtures
npm run typecheck
npm test
npm run build-storybook
```

A red check blocks the change. Do not report work as done with a red check.

## Adding a component

- One folder per component under `src/components/<kebab-name>/`.
- The component takes props; it never fetches, stores game state or computes a rule.
- Import its own CSS. Use tokens only: `var(--gold)`, never `#c9a227`.
- Stories: default, hover, focus, disabled, pending, and the edge case that matters.
- `tags: ["autodocs"]` on the meta; a docs description in English; player copy in Russian.
- Add a test when behaviour is not purely visual (semantics, keyboard, clamping).

## Story conventions

- Titles: `Foundations/Color`, `Components/Button`, `Patterns/Top bar`, `Screens/Путешествие`.
- Story names state the situation: `Disabled — not enough silver`, not `Story2`.
- `args` over `render`; `render` only for matrices and screens.
- No `Math.random()`, no `Date.now()`, no timeouts. Fixtures are deterministic.
- Screens set `parameters: { layout: "fullscreen", screen: true }`.

## Copy

Every player-facing string is Russian, sentence case, with units: «Идти · 1 сила», «7 · снижение 26%».
No lorem, no «Текст», no English leak. Developer-facing labels (story names, prop docs) stay English.

## Tokens and spacing

- Colour, radius, type and easing live in `src/tokens/tokens.json`.
- Spacing is a 4 px grid: padding, margin, gap and offsets are multiples of 4.
- Fixed component metrics (a 10 px bar, a 36 px control) are documented in the design system, not invented here.

## Pull requests

- One component or one screen per pull request.
- Include a screenshot of the docs page and of the screen at 1440.
- Say which design-system rule the change touches, if any.
