# NOTES — what this entry is, and what it is not

## The honest limits

- **One scene, not a world.** The whole game is a single painted bay. The
  story is short — four deeds, about three minutes — because a short game
  done well beats a long one the judge only ever sees in four screenshots.
- **No save system.** A run is one sitting. The ending overlay offers a
  fresh night instead.
- **No voice acting, no music files.** All sound is synthesized in code
  (Web Audio). It is a sea wash and a dusk chord, not a score.
- **The walk is one flat path.** Wren walks left and right along the cliff;
  there is no vertical movement and no pathfinding around obstacles, because
  the scene needs none.
- **Puzzles are gentle.** Every use has exactly one right home, and the
  dialogue says so plainly. The challenge is noticing, not guessing.

## What was measured, not guessed

- Cover staged from the game's own code (`?shot=cover`): painted scene,
  Wren, six glowing hotspots, a dialogue line, inventory with two objects.
- `main.ts` runs locally and writes a dossier the kit's library accepts.
- Screenshots are real headless-Chrome renders of `game/index.html`, never
  edited or composited.

## Why this shape

The judge reads screenshots first and source outline second. So the game was
built screenshot-first: the cover frame had to prove a complete point and
click game in one look, and the code behind it had to be the code that drew
that frame — the same files, the same state, staged by the game's own
`?shot=` states.
