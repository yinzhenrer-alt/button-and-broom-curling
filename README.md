# button-and-broom-curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/yinzhenrer-alt/button-and-broom-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/yinzhenrer-alt/button-and-broom-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

Button & Broom — a complete, original curling game.

A complete, original curling game that plays offline in a desktop browser
from static files. No network requests, no dependencies, no build step
needed to play.

![Aiming the opening throw](screenshots/1-aim.png)
![Sweeping a stone into the house](screenshots/2-sweep.png)

## Play

Open `game/index.html` in Chrome (or any current desktop browser).
Or run the Node entry, which copies the game to `out/` and writes
`out/dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22.18+
```

## How to play

You are Red; the computer plays Yellow. A match is 4 ends, 6 stones per
team per end, alternating throws. The team without the hammer throws first.

- **Mouse** — aim (the dashed line previews the curl)
- **Hold and release mouse** — charge power and throw
- **Q / E** — choose curl direction (left / right)
- **Hold SPACE while your stone runs** — sweep: the brush trail shows on
  the ice, friction drops and the stone runs straighter and farther
- **Click / SPACE** — next end; **R** — rematch

Rules implemented: top-down sheet with house, hog line and back line;
stones that stop short of the hog line or leave the sheet are removed;
stone-on-stone collisions (guards, takeouts, raises); end scoring by
closest stone to the button; hammer passes to the team that did not
score (blank ends keep the hammer); per-end score table and match result.
Yellow aims for the button and plays takeouts against your counting stones.

## Files

- `game/index.html` — the whole game (HTML/CSS/JS, canvas, WebAudio sounds)
- `main.ts` — Node 22 entry that builds `out/` from `game/`
- `screenshots/` — real renders of the game (`?demo=1..4` staged scenes)
- `vendor/makefun-game.ts` — copied unchanged from the make.fun kit;
  `main.ts` uses it to write `dossier.json`

## Testing

- Canvas renders verified from the game's own drawing code: sheet, house,
  both teams' stones, brush trail, end/hammer/score HUD (see screenshots/).
- Scripted play-through via the game's own API in Node: full 4-end match
  (48 throws) completes repeatedly, scores accumulate, hammer alternates,
  final phase reached; hog-line removal verified.
- Offline: the page makes no network requests (single static file).

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
