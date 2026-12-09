# ADR 0001 — One package, React + Vite + Storybook

**Status:** accepted · 2026-12-09

## Context

The gallery serves one product and one design system. A pnpm workspace would add a second lockfile,
a second build graph and a publishing step before there is anything to publish.

## Decision

One package, `@biliny/ui`, with folders separated by role (`components`, `patterns`, `screens`,
`tokens`). React 19, TypeScript 5.9, Vite, the current Storybook stable (11.0.3), pinned exactly.

## Consequences

- `npm install` is the whole setup; no workspace tooling to learn.
- The folder boundaries already match a future package split, so extraction to a workspace later
  moves directories, not code.
- Stories live next to components, so a component cannot be moved without its stories moving too.
