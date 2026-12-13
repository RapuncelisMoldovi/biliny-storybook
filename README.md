# Былины · Storybook

A standalone React + TypeScript gallery for «Былины». The design base is the clickable prototype
in the game repository (`prototype/`). This gallery mirrors its components and their states.
It does not invent a second look.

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
| Foundations | 8 pages | `src/foundations` |
| Primitives | 24 components | `src/components/*` |
| Patterns | 17 compositions | `src/patterns/*` |
| Screens | 2 screens (Капище, Острог) | `src/screens/*` |
| Stories | 163 stories (43 entries) | co-located with their component, pattern or screen |

The gallery focuses on components and patterns, plus the Капище (`shrine`) and Острог (`ostrog`) screens mirrored from the prototype. Working screens live in the game repository's `prototype/` and `mockups/`.

## Architecture

```text
.storybook/        config: stories glob, toolbar globals, dark manager theme
src/tokens/        tokens.json → build.mjs → tokens.css + tokens.ts
src/components/    one folder per primitive: tsx, css, stories, tests
src/patterns/      compositions; may import components, never the other way round
src/fixtures/      view models + a hash-locked copy of the game's data/*.json
src/storybook/     the gallery decorator
tools/             zero-dependency checks and the fixture sync
```

Rules the layout enforces:

- components import nothing from patterns or fixtures;
- patterns import components, never fixtures;
- nothing imports the game's screens;
- a component folder owns its CSS, stories and tests.

## Tokens

`src/tokens/tokens.json` is the only source of colour, spacing, radius, type and easing. Run
`npm run tokens` after an edit; it regenerates `tokens.css` and `tokens.ts`. A raw hex outside the
generated file fails `npm run check`.

The palette and the component states come from the forged prototype (`prototype/styles.css` and
`prototype/screens/` in the game repository). The 4 px spacing grid still comes from
`docs/ui/design-system.md`. One older contrast note remains in `docs/decisions.md`.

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

The visual record is in [`docs/gallery`](docs/gallery/README.md): the primitives, patterns and the
colour palette. Working screens are captured in the game repository's `mockups/`, not here.

## Consuming it from `apps/web` (M0)

1. The package is `@biliny/ui`; components keep their folder paths.
2. Move `src/components` and `src/patterns` into the package, keep stories co-located.
3. `src/tokens/tokens.css` becomes the app's global theme import.
4. Fixtures stay here; the app receives server projections instead.
5. The dependency is one-way: web → ui. This repository never imports the app.
