# Screenshots

Captured from the running gallery at 1440×900 canvas scale, dark manager theme.

| File | What it shows |
|---|---|
| `travel-1440.png` | `Screens/Путешествие · Full` |
| `combat-1440.png` | `Screens/Бой · Full` |
| `action-bar.png` | Combat action bar with the «Сокруш.» tooltip open |
| `hero-1440.png` | `Screens/Герой · Full` |
| `button.png` | `Components/Button · Variants` with the docs page |
| `color.png` | `Foundations/Color · Palette` |
| `rarity-frames.png` | `Components/Bag cell · Every rarity` — six 2 px frames over item art |
| `equipment-slots.png` | `Components/Equipment slot · All ten placeholders` |
| `stat-row.png` | `Components/Stat row · All stats` — 24 px painted icons |
| `divine-frame.png` | The sacred frame at 10×: border light, dust, halo |
| `icons.png` | `Foundations/Icons · Painted` — gold, silver, heart |
| `live-page.png` | The deployed gallery at 1920 px, screen frame at 1:1 |

## Refreshing them

1. `npm run storybook` and open the story.
2. Set the browser to at least 1600 px wide so the screen frame reaches 1:1.
3. Hide the addon panel (the `A` key) for full-screen captures.
4. Save as PNG at 1440×900 for screens, viewport-size for docs pages.
5. Replace the file here and mention it in the pull request.

Chromatic is not wired: there is no token. Until there is, this folder is the visual record and the
`play`-free stories keep the markup honest.
