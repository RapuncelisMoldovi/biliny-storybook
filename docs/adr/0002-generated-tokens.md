# ADR 0002 — Tokens are generated, never hand-written

**Status:** accepted · 2026-12-09

## Context

The game repo ships tokens as a CSS block and repeats the palette in design docs. Hand-editing both
drifts. The gallery needs the same values in CSS and in TypeScript (for docs tables and tests).

## Decision

`src/tokens/tokens.json` is the only source. `src/tokens/build.mjs` emits `tokens.css` (custom
properties) and `tokens.ts` (typed accessors). Both generated files are committed so a clean clone
builds without a prebuild step, and `tools/check-tokens.mjs` rejects a colour literal anywhere else.

## Consequences

- A colour change is one JSON edit and `npm run tokens`.
- Component CSS uses `var(--token)`; a typo fails the check as an unknown custom property.
- Token names intentionally match the game mockups (`--bg`, `--gold`, `--line`) so the port is
  mechanical and a visual diff against `mockups/styles.css` is explainable.
