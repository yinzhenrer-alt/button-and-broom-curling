# button-and-broom-curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/yinzhenrer-alt/button-and-broom-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/yinzhenrer-alt/button-and-broom-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

# Button & Broom — Curling Championship

A complete, original curling game that plays offline in a desktop browser
from static files. No network requests, no dependencies, no build step
needed to play — one self-contained `game/index.html` (canvas 1280×720,
WebAudio sound, all artwork drawn in code).

You are Red. The computer plays Yellow. Win three matches in a row —
Quarterfinal, Semifinal, Final — to lift the tournament trophy.

![Title menu over a live sheet: difficulty select, tournament ladder, achievements](screenshots/1-menu.png)
![Sweeping a stone into a contested house, achievement toast up](screenshots/2-sweep.png)
![End scored: counting stones highlighted, per-end table](screenshots/3-end-score.png)
![Champions: trophy, confetti and final score table](screenshots/4-final.png)

## What's in the arena

- **Broadcast presentation** — dark arena with crowd silhouettes, phone
  lights, spotlight cones and dust, advertising boards with an LED strip,
  glossy gradient ice with sheen bands, pebble texture, skate scratches, a
  far-end house painted under the ice, and glowing house rings with a
  pulsing button.
- **Big readable stones** — 3D-shaded granite with team band, rotating
  handle, specular highlight, contact shadow and motion ghosts at speed.
- **Players on the ice** — the thrower lunges in the hack, two sweepers
  work in front of a running stone with brooms and ice spray, and the skip
  calls the shot from behind the house. Yellow sweeps its own stones too.
- **Full game UI** — title menu with how-to card, three difficulties,
  tournament ladder and achievement shelf; live scoreboard (score, end,
  hammer, stones left, pause/sound); power gauge with draw/takeout zones;
  curl selector; aim dots that preview the bend; ghost trail of the last
  stone while you aim the next.
- **Drama** — collision sparks and clacks, "TAKEOUT WEIGHT!" and
  "ON THE BUTTON!" callouts, slow-motion on the last stone of an end,
  scoring pulse rings with counting stones lit one by one, and a confetti
  trophy ceremony with the full per-end table.
- **Progression** — 3 AI difficulties (Rookie / Pro / Champion: aim error,
  power error and takeout appetite), a 3-round tournament, and 6
  achievements (First Takeout, On the Button, Big End, Shutout, Sweep
  Master, Champion) with unlock toasts. Progress persists in localStorage.

## Play

Open `game/index.html` in Chrome (or any current desktop browser).
Or run the Node entry, which copies the game to `out/` and writes
`out/dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22.18+
```

## How to play

A match is 4 ends, 6 stones per team per end, alternating throws.
The team without the hammer throws first.

- **Mouse** — aim (the dotted line previews the curl, ring = predicted stop)
- **Hold and release mouse** — charge power and throw (green zone = draw
  weight, red end = takeout weight)
- **Q / E** — choose curl direction (left / right)
- **Hold SPACE while your stone runs** — sweep: two sweepers jump in,
  friction drops, the stone runs straighter and farther
- **P / Esc** — pause · **M** — sound on/off · **R** — restart match
- **1 / 2 / 3** in the menu — difficulty; **Enter** — start

Rules implemented: top-down sheet with house, hog lines and back line;
stones that stop short of the hog line or leave the sheet are removed;
stone-on-stone collisions (guards, takeouts, raises); end scoring by
closest stone to the button, counting only stones closer than the
opponent's best; hammer passes to the team that did not score (blank ends
keep the hammer); per-end score table and match result. Yellow reads the
house: draws to the button, guards a lead, and plays takeouts against your
counting stones — sharper and more ruthless on higher difficulties.

## Files

- `game/index.html` — the whole game (HTML/CSS/JS, canvas, WebAudio sounds).
  `?demo=1..4` stages the four screenshot scenes (menu / sweep / end
  scored / final) and freezes them for capture. `window.__game` exposes
  the match API (`G`, `throwStone`, `aiThrow`, `scoreEnd`, `newMatch`,
  `stage`, `physics`, `settleThrow`, …) for scripted testing.
- `main.ts` — Node 22 entry that builds `out/` from `game/`
- `screenshots/` — real renders of the game's own drawing code
  (`?demo=1..4`, 1280×720, each well under the 256 KB dossier cap)
- `vendor/makefun-game.ts` — copied unchanged from the make.fun kit;
  `main.ts` uses it to write `dossier.json`

## Testing

- Scripted play-through via the game's own API in Node (canvas rendered
  with a real Skia-backed 2D context): 6 full 4-end matches (48 throws
  each) across all 3 difficulties complete to the final phase; per-end
  scores sum to the match score every time.
- Hog-line removal verified (a light stone stopping short is removed);
  scoring verified (closest-stone counting, hammer flips to the loser,
  blank end keeps the hammer, `scoreEnd` is idempotent); takeout verified
  (a takeout-weight stone knocks Yellow out of the house and unlocks the
  achievement); tournament win is counted exactly once and launches the
  confetti ceremony.
- All four `?demo=1..4` scenes render at 1280×720; screenshots are
  113–131 KB each, under the 262,144-byte cap. `node main.ts` builds the
  dossier successfully within its text/screenshot limits.
- Offline: the page makes no network requests (single static file).

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
