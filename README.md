# The Last Light of Marrow Bay — a point and click game

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/besan11/point-and-click-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/besan11/point-and-click-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete, original point and click adventure in one painted dusk scene.
Wren, the keeper's apprentice, must light the dark lighthouse before the
ship *Merryweather* reaches the rocks. Entry for the
[make.fun best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

## The story in one line

Feed the cat, find the key, open the cottage, oil the lamp — and light it
before the ship finds the rocks.

## How to play

- **Click a glowing ring** — Wren walks there, then the action answers at
  once. No waiting, no wandering.
- **Click an inventory object, then a ring** — use it there. The fish is for
  Pip, the key is for the door, the oil and the matches are for the lamp.
- **Click a line of dialogue** to read on. **Esc** puts an object away.
- **Pip remembers.** Feed him once and he finds the key for you — he never
  asks twice, and he purrs about it for the rest of the night.

## What is in the scene

- A painted dusk bay: lighthouse (the focal point), cottage, cliffs, sea,
  and the *Merryweather* waiting offshore
- Wren, readable by her red scarf; Pip the lantern cat, grey with a white
  chest
- Six hotspots with glowing rings and hover labels that name the verb
- A dialogue box with a named speaker, and an inventory strip that always
  holds at least two objects
- Synthesized sound only — sea wash, a dusk chord, pickup chimes, Pip's
  purr, and the lamp's ignition swell. No audio files ship in the game.

## Run it

```sh
node serve.ts
# open http://localhost:8080 in a desktop browser
```

No build step, no network request: every file the game loads sits under
`game/`. The hand-in program is `main.ts` (Node 22):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

| File | One job |
| --- | --- |
| `game/index.html` | The page shell and canvas |
| `game/style.css` | Page chrome, nothing else |
| `game/src/main.js` | Bootstrap, game loop, staged shots |
| `game/src/state.js` | The one game-state object and inventory |
| `game/src/scene.js` | The painted bay: sky, sea, cliffs, lighthouse, cottage |
| `game/src/characters.js` | Wren and Pip, drawn and walking |
| `game/src/hotspots.js` | Clickable rings, labels, hit-testing |
| `game/src/dialogue.js` | The dialogue box |
| `game/src/inventory.js` | The inventory strip and item icons |
| `game/src/puzzles.js` | The story: what each use and talk does |
| `game/src/audio.js` | Synthesized sea, music, and effects |
| `game/src/input.js` | Mouse, keyboard, click-to-walk |
| `game/src/effects.js` | Fireflies, title screen, ending overlay |
| `main.ts` | Copies `game/` + `screenshots/` and writes `dossier.json` |
| `vendor/makefun-game.ts` | The kit's dossier library, unchanged |
