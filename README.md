# button-and-broom-curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/yinzhenrer-alt/button-and-broom-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/yinzhenrer-alt/button-and-broom-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

# Button & Broom — Curling Championship

A complete, original curling game that plays offline in a desktop browser
from static files. No network requests, no dependencies, no build step
needed to play — one self-contained `game/index.html` (canvas 1280×720,
WebAudio sound, all artwork drawn in code).

Four ways to play on the same ice: a 3-round **Championship** tournament
against Yellow, six one-stone **Puzzle Challenges**, local **2P Versus**
on one mouse, and a career **Stats & Replay** room. Every throw is
recorded — press **T** and a ghost stone replays your last line.

![Menu hero: Championship / Puzzle Challenges / 2P Versus / Stats mode cards over a live contested house, tournament ladder and achievements](screenshots/1-menu.png)
![Championship point: 5–5 in End 4, last stone sweeping in slow motion toward a contested house, phone-light crowd](screenshots/2-sweep.png)
![Puzzle Challenge 5 "Around the Guard": curling the aim preview around the guard stone into the inner house, tied 5–5 with the hammer](screenshots/3-end-score.png)
![Champions: trophy, confetti, per-end score table and career stat highlights under a sea of phone lights](screenshots/4-final.png)

## Modes

- **Championship** — You are Red, the computer plays Yellow. Win three
  matches in a row (Quarterfinal, Semifinal, Final) to lift the trophy.
  Three AI difficulties (Rookie / Pro / Champion: aim error, power error
  and takeout appetite); Yellow reads the house, guards a lead, plays
  takeouts against your counters and sweeps its own stones.
- **Puzzle Challenges** — six preset endgames, each framed as the same
  pressure moment: End 4, tied 5–5, hammer yours. *First Draw*, *On the
  Button*, *Takeout!*, *Double Trouble* (clear both Yellows in two
  stones), *Around the Guard* (curl round the guard into the inner
  house) and *Three-Point Swing* (remove Yellow and count three).
  Goal banner, stones-left pips, instant win/fail verdict, next-puzzle
  flow and cleared progress that persists between visits.
- **2P Versus** — local two-player on the same mouse and keys. Player 1
  (Red) and Player 2 (Yellow) alternate throws with the full 4-end
  scoring and hammer rules; the scoreboard, deck banner, thrower,
  sweepers and skip all switch to whoever is throwing, and a close
  final end becomes MATCH POINT.
- **Replay** — every thrown stone's trajectory is recorded point by
  point. Press **T** (or the REPLAY button) and a translucent ghost
  stone re-runs the exact line over its dashed track; exit any time.
  Replay never touches match state.

## Presentation

- **Cinematic broadcast arena** — dark arena with crowd silhouettes and
  a twinkling phone-light sea, volumetric spotlight cones with dust,
  advertising boards with an LED strip, and a vignette that keeps the
  sheet centre bright.
- **Glossy living ice** — gradient sheet with diagonal sheen bands,
  pebble texture, skate scratches, a far-end house painted under the
  ice, far-end haze and foreground mist for depth, a halo of light
  pooling around glowing house rings with a pulsing button, and mirror
  reflections of every stone and player stretched across the ice.
- **Big readable stones** — 3D-shaded granite with team band, rotating
  handle, specular highlight, contact shadow, speed lines and motion
  ghosts at pace; swept ice leaves a bright brush track with dense
  ice spray.
- **Players on the ice** — bigger, detailed athletes with jersey
  numbers, helmets, broom bristles and ice reflections: the thrower
  lunges in the hack, two sweepers work in front of a running stone,
  and the skip calls the shot from behind the house.
- **Full game UI** — mode-card title menu, puzzle select grid, live
  scoreboard (score, end, hammer, stones left, pause/sound), power
  gauge with draw/takeout zones, curl selector, aim dots that preview
  the bend, and a ghost trail of the last stone while you aim the next.

## Drama

- **Championship point** — the last stones of a close final end pulse
  the frame edges, raise a CHAMPIONSHIP POINT banner, set the crowd's
  phone lights flashing and drop into slow motion with a SLOW-MO badge
  and trajectory afterimages.
- Collision shockwave rings, spark bursts and clacks; "TAKEOUT
  WEIGHT!", "ON THE BUTTON!" and "PUZZLE CLEARED!" callouts.
- Scoring pulse rings with counting stones lit one by one under
  pillars of light; a confetti trophy ceremony with the full per-end
  table and your career highlights.

## Progression

- 3-round tournament ladder, 6 puzzle challenges and **8 achievements**
  (First Takeout, On the Button, Big End, Shutout, Sweep Master,
  Champion, Puzzle Solver, Versus Victor) with unlock toasts.
- Tournament wins, achievements, puzzle clears, difficulty and career
  stats all persist in `localStorage` (v2 saves load unchanged).

## Stats

- A career panel (menu card or pause menu) tracks throws, in-the-house
  percentage, takeouts, stones on the button, seconds swept and matches
  won, plus puzzles cleared, achievements and versus wins — with a
  reset button. Highlights also appear on the champions screen.

## Play

Open `game/index.html` in Chrome (or any current desktop browser).
Or run the Node entry, which copies the game to `out/` and writes
`out/dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22.18+
```

## How to play

A match is 4 ends, 6 stones per team per end, alternating throws.
The team without the hammer throws first. In Versus, pass the mouse to
whoever is throwing; in Puzzles, one perfect stone can win the end.

- **Mouse** — aim (the dotted line previews the curl, ring = predicted stop)
- **Hold and release mouse** — charge power and throw (green zone = draw
  weight, red end = takeout weight)
- **Q / E** — choose curl direction (left / right)
- **Hold SPACE while your stone runs** — sweep: two sweepers jump in,
  friction drops, the stone runs straighter and farther
- **T** — replay the last stone as a ghost · **P / Esc** — pause ·
  **M** — sound on/off · **R** — restart
- **1 / 2 / 3** in the menu — difficulty; **1–6** in puzzle select —
  jump straight into a challenge; **Enter** — start

Rules implemented: top-down sheet with house, hog lines and back line;
stones that stop short of the hog line or leave the sheet are removed;
stone-on-stone collisions (guards, takeouts, raises); end scoring by
closest stone to the button, counting only stones closer than the
opponent's best; hammer passes to the team that did not score (blank
ends keep the hammer); per-end score table and match result.

## Files

- `game/index.html` — the whole game (HTML/CSS/JS, canvas, WebAudio
  sounds). `?demo=1..4` stages the four screenshot scenes (menu hero /
  championship-point sweep / puzzle around the guard / champions) and
  freezes them for capture. `window.__game` exposes the match API
  (`G`, `throwStone`, `aiThrow`, `scoreEnd`, `newMatch`, `startVersus`,
  `startPuzzle`, `startReplay`, `stage`, `physics`, `settleThrow`,
  `PUZZLES`, …) for scripted testing.
- `main.ts` — Node 22 entry that builds `out/` from `game/`
- `screenshots/` — real renders of the game's own drawing code
  (`?demo=1..4`, 1280×720, each under the 256 KB dossier cap)
- `vendor/makefun-game.ts` — copied unchanged from the make.fun kit;
  `main.ts` uses it to write `dossier.json`

## Testing

- Scripted play-through via the game's own API in Node (canvas rendered
  with a real Skia-backed 2D context): full 4-end Championship matches
  at all 3 difficulties and a full 2P Versus match (both players
  alternating, 48 throws each) complete to the final phase; per-end
  scores sum to the match score every time.
- All 6 Puzzle Challenges proven clearable by solver search over
  aim/power/curl (including the two-stone Double Trouble), with
  success and failure verdicts, stones-left accounting and persisted
  clear progress verified.
- Replay verified to record the full trajectory and leave stones,
  score, end and hammer byte-identical after playback; hog-line
  removal, closest-stone scoring, hammer flips, blank-end hammer and
  `scoreEnd` idempotence verified; career stats accumulate and survive
  a localStorage save/load round-trip.
- All four `?demo=1..4` scenes render at 1280×720 and were visually
  checked (no clipped or overlapping text); screenshots are
  162–180 KB each, under the 262,144-byte cap. `node main.ts` builds
  the dossier successfully within its text/screenshot limits.
- Offline: the page makes no network requests (single static file, no
  external URLs or assets).

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
