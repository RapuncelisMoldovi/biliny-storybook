# Decisions and assumptions

| Date | Decision | Why |
|---|---|---|
| 2026-12-09 | Storybook 11.0.3, React 19.3.1, Vite 8.4.2, TypeScript 5.9.3, pinned exactly | Latest stable at creation time; exact pins keep the CI reproducible |
| 2026-12-09 | npm instead of pnpm | The build environment blocked pnpm's global store lock; npm needs no global state. The game repo can still use pnpm |
| 2026-12-09 | One package, not a workspace | ADR 0001 |
| 2026-12-09 | Tokens generated from JSON | ADR 0002 |
| 2026-12-09 | Plain CSS in layers | ADR 0003 |
| 2026-12-09 | Only designed screens exist | Placeholder shells for registration, character creation, Острог, merchant, Капище, expedition board and results were removed: they read as invented product decisions. Screens return one at a time, with a design note |
| 2026-12-10 | The gallery is components and patterns only | Working screens are a game-repo artifact; keeping a React copy in Storybook duplicated the mockups and drifted from them. Screens stay in the game's `mockups/` and client |
| 2026-12-09 | No Chromatic token | Visual regression runs as a documented manual screenshot pass until a token exists; CI never pretends to run it |
| 2026-12-09 | No icon package | Twelve glyphs cover the current screens; a real icon set is a later pass |
| 2026-12-09 | Rarity is the frame colour, not a badge inside the frame | Owner decision: the six tiers read from the border colour of the slot, bag cell, item card and merchant row. The tier name stays in the accessible name and the tooltip. `docs/ui/design-system.md` is aligned with the prototype (2 px frame + diamond pip); only the archived mockups keep shape badges |
| 2026-12-09 | Divine equipment shimmers in pure CSS | The prototype divine frame keeps the warm glow and adds three sparks on a 6 s loop. No colour sweep. Reduced motion leaves the glow |
| 2026-12-10 | The clickable prototype is the design base | Components and states in this gallery are taken from `prototype/` in the game repo. The gallery does not lead the look |
| 2026-12-09 | Painted gold, silver and heart icons | Superseded 2026-12-10. The painted heart is not used. Gold and silver are the purse coins in the prototype header |
| 2026-12-09 | Abilities are square PNG slots | Each action is a 64 px square with the future skill PNG inside, a cost badge in the corner, and the name and description in a tooltip on hover and on keyboard focus. The placeholder is the same art slot the toolbars already outline, so dropping a PNG is a one-line change |
| 2026-12-14 | The Заречье map is a hex field of pictured cells; the diamond pins and the single panorama are retired | The owner's sketch is the composition reference. 36 pointy-top cells, one full-colour PNG per cell copied from the game's `art/map/hex`, masked to the hexagon in CSS. `Patterns/Map field` and `Patterns/Map list` own the layout and the list rule; `Components/Map node`, `Map legend` and `Map route` own the cell, its states and the route line. Cell geometry is registered as `--hex-w`, `--hex-h` and `--hex-ring-pad`. Places and terrain reach the patterns as props; the twelve destinations are a fixture |

## Measured contrast

The design system documents ratios against `--panel`; measured values on both surfaces:

| Token | On `--bg` | On `--panel` | Documented |
|---|---|---|---|
| `--text` | 14.5:1 | 13.2:1 | 13.2:1 |
| `--muted` | 7.9:1 | 7.2:1 | 7.2:1 |
| `--dim` | 5.8:1 | 5.3:1 | 5.3:1 |
| `--gold` | 7.8:1 | 7.2:1 | 7.2:1 |
| `--gold-bright` | 13.5:1 | 12.4:1 | 12.4:1 |
| `--blood-text` | 5.4:1 | 4.9:1 | 4.9:1 |
| `--green` | 6.6:1 | 6.0:1 | 6.0:1 |
| `--blue` | 8.3:1 | 7.6:1 | 7.6:1 |
| `--border` | 3.7:1 | 3.3:1 | 3.3:1 |

The mockups README and the CSS comment disagree with the design system about `--muted`
(5.5:1 and 6.4:1). The measured value is 7.9:1 on `--bg` and 7.2:1 on `--panel`; the design
system is correct and the two comments should be fixed in the game repository.

## Assumptions to confirm with the owner

1. The repository is `biliny-storybook`, owned by `RapuncelisMoldovi`.
2. The gallery judges components and patterns; working screens are reviewed in the game repository's `mockups/`.
3. The action bar keeps eleven buttons at 1440 px; labels may shorten (Рассеч., Сокруш.) but never drop a cost.
4. The gallery is public so GitHub Pages can serve it; if it must be private, deployment needs a paid plan or another host.
