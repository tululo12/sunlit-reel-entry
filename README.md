# sunlit-reel-entry

[![make.fun bounty](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/tululo12/sunlit-reel-entry/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/tululo12/sunlit-reel-entry/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

**SUNLIT REEL** — a bright lagoon fishing game. Cast from a little wooden
boat, hook the bite on the "!", then reel against a living tension meter:
hold to pull the fish in, ease off before the line snaps. Six species fill
your album across three sunny spots — Lagoon Dawn, Coral Reef and Golden
Bay. Complete the album, or land the rare Golden Koi, before sunset.

## How to play

- **ENTER / tap** — start (and restart after victory or defeat).
- **← → or A/D** — move the boat along the lagoon.
- **Hold SPACE / press-and-hold** — charge the cast, release to throw.
  The bait sinks and the nearest fish drifts in.
- **SPACE on the "!"** — hook the bite before it steals the bait.
- **Hold to reel, ease off to cool down** — the tension meter must stay
  out of the red. A struggling fish spikes the tension; at 100 the line
  snaps and you lose one of three line-strength hearts.
- Catch the day's quota (3 → 4 → 5) across **Lagoon Dawn**, **Coral Reef**
  and **Golden Bay**. Every species caught fills the album strip.
- **Win** by completing the 6-fish album or landing the rare Golden Koi.
  **Lose** if the line snaps three times, or sunset ends day 3 with the
  album incomplete.

Species: Clownfish 100 · Blue Tang 150 · Pufferfish 200 · Silver Tuna 300 ·
Pink Octopus 400 · Golden Koi 1000 (points scale with the fish's weight).

## Run it

Open `game/index.html` in any browser — no build step, no dependencies.
Screenshot presets: `game/index.html?shot=cover|play|victory|defeat`.

Entry runner (Node standard library only): `node main.ts` copies `game/`
and `screenshots/` into `MAKEFUN_OUTPUT_DIR` (default `./out`) and writes a
deterministic `dossier.json`.

## Layout

- `game/index.html` — page shell and help strip.
- `game/src/data.js` — species, spots, seeded RNG.
- `game/src/logic.js` — pure state machine: cast, bite, reel, album, days.
- `game/src/render.js` — lagoon, boat, angler, fish, line and meters.
- `game/src/hud.js` — HUD, cover, caught card, victory and defeat.
- `game/src/input.js` — keyboard and touch.
- `game/src/shots.js` — screenshot presets seeded from real game state.
- `game/src/main.js` — boot and main loop.
- `screenshots/` — cover, play, victory and defeat at 1024×640.
- `main.ts` — deterministic entry runner; `shots.json` — preset manifest.

