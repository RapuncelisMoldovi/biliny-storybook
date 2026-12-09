# ADR 0004 — Fixtures are copied and hash-locked

**Status:** accepted · 2026-12-09

## Context

The gallery needs the game's real content (items, classes, locations, enemies, gods, balance) to
render believable screens. Importing from a sibling checkout would break a clean clone and couple
the gallery's build to the game repository's state.

## Decision

`tools/sync-fixtures.mjs` copies `data/*.json` from the game repository into `src/fixtures/data/`
and writes `fixtures.lock.json` with the source commit and a SHA-256 per file. `check-fixtures.mjs`
fails if a file is missing, extra, or edited by hand. View models in `src/fixtures/index.ts` are
curated on top of that copy.

## Consequences

- The gallery builds from a clean clone with no sibling directory present.
- Updating content is one command and one reviewed diff, with provenance recorded.
- Hand-editing a fixture is caught before it silently diverges from the game's numbers.
