# Былины · Storybook

A standalone React + TypeScript gallery for the visual language of «Былины»: tokens, primitives,
patterns, all eleven screens, their states and the real Russian copy. It is the reference a designer,
a front-end developer and a tester open before they touch the game client.

This repository is separate on purpose. It is a design and QA artifact, not application code: it never
talks to a server, never computes game state and never ships inside the client. The eventual client
consumes it as `@biliny/ui`.

## Quick start

```bash
npm install
npm run storybook        # http://localhost:6006
```

```bash
npm run check            # tokens, 4 px grid, stories, fixtures
npm run typecheck
npm test
npm run build-storybook
```

## What is inside

| Area | Count | Where |
|---|---|---|
| Foundations | 7 pages | `src/foundations` |
| Primitives | 15 components | `src/components/*` |
| Patterns | 11 compositions | `src/patterns/*` |
| Screens | 11 screens, 3 fully built | `src/screens/*` |
| Stories | 111 | co-located with their component |

The three screens that exist as full mockups in the game repository are built here from real
components and real numbers: **Путешествие**, **Бой**, **Герой**. The other eight —
**Вход**, **Регистрация**, **Сотворение героя**, **Острог**, **Торговец**, **Капище**,
**Доска вылазок**, **Итоги** — are shells: real layout, real copy, fixture data, marked `draft`.

## Architecture

```text
.storybook/        config: stories glob, toolbar globals, dark manager theme
src/tokens/        tokens.json → build.mjs → tokens.css + tokens.ts
src/components/    one folder per primitive: tsx, css, stories, tests
src/patterns/      compositions; may import components, never the other way round
src/screens/       1440×900 compositions; may import patterns and fixtures
src/fixtures/      view models + a hash-locked copy of the game's data/*.json
src/storybook/     the screen frame and the gallery decorator
tools/             zero-dependency checks and the fixture sync
```

Rules the layout enforces:

- components import nothing from patterns, screens or fixtures;
- patterns import components, never screens;
- screens import patterns and fixtures, and nothing imports a screen;
- a component folder owns its CSS, stories and tests.

## Tokens

`src/tokens/tokens.json` is the only source of colour, spacing, radius, type and easing. Run
`npm run tokens` after an edit; it regenerates `tokens.css` and `tokens.ts`. A raw hex outside the
generated file fails `npm run check`.

The palette, spacing scale and component metrics come from `docs/ui/design-system.md` in the game
repository. One discrepancy is recorded in `docs/decisions.md`: `--muted` is documented as 5.5:1,
6.4:1 and 7.2:1 in different files; the measured value is used here.

## Fixtures

`src/fixtures/data/*.json` is a one-way copy of the game's content data, locked by SHA-256 in
`fixtures.lock.json` with the source commit. Refresh it with:

```bash
npm run fixtures:sync -- --from ../Biliny
```

The gallery builds from a clean clone: nothing reads a sibling checkout at build time.

## Adding a component

1. `src/components/<name>/`: `<name>.tsx`, `<name>.css`, `<name>.stories.tsx`.
2. Props only — no fetching, no timers, no game state.
3. Stories for default, hover, focus, disabled and the edge case that matters.
4. `npm run check && npm run typecheck && npm test`.

See `src/foundations/contributing.mdx` for the long version.

## Deployment

`npm run build-storybook` emits a static site in `storybook-static/` with a relative asset base, so the
same artifact works at a domain root and under a repository subpath.

The site is live at <https://rapuncelismoldovi.github.io/biliny-storybook/>, published from the
`gh-pages` branch. CI and Actions-deployment templates are in [`docs/ci`](docs/ci/README.md); enabling
them needs the `workflow` token scope, which the repository-creating account does not have.

## Screenshots

The visual record is in [`docs/screens`](docs/screens/README.md): the three full screens at 1440×900,
the button variants and the colour palette.

## Consuming it from `apps/web` (M0)

1. The package is `@biliny/ui`; components keep their folder paths.
2. Move `src/components` and `src/patterns` into the package, keep stories co-located.
3. `src/tokens/tokens.css` becomes the app's global theme import.
4. Fixtures stay here; the app receives server projections instead.
5. The dependency is one-way: web → ui. This repository never imports the app.
