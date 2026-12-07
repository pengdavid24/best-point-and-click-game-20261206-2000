# Emberwick Light

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/pengdavid24/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/pengdavid24/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point-and-click adventure in one stormy evening. You are **Mara Venn**,
keeper of Emberwick Light. The mail ship *Meridian* is coming in blind
through a rising storm, and the lamp is dark. Relight it before she finds
the rocks — with the help of Biscuit, a cat who notices everything and
remembers all of it.

## Play

Serve `game/` with any static file server and open it in a desktop browser:

```
node serve.ts
```

then open the local address it prints. The game is plain static files: no
build step, no network requests, no libraries. Everything is painted with
canvas 2D and every sound is synthesized with WebAudio.

- **Click** the ground to walk; click a glowing object to walk over and use it.
- **Verbs** — Look, Take, Use, Talk (keys 1–4) — change what a click means;
  a plain click picks the sensible verb.
- **Inventory** — click an object to hold it, then click where it belongs.
  Look at the pocket watch for a hint that comes from the story.
- **Talk to Biscuit.** He remembers the herring, the padlock, and everything else.
- Keyboard: arrows or A/D walk, Space advances dialogue, Esc puts an object
  down, H help, M mute, R restart.

The puzzle chain follows the story: a herring moves the cat, the cat guards
the key, the key opens the shed, the rope mends the cliff path, and the
chalkboard in the lamp room lists the lighting order — glass open, oil in,
flame lit, glass closed, crank turned.

## Layout

- `game/index.html`, `game/style.css` — page chrome: dialogue panel, verb
  bar, inventory strip.
- `game/src/state.js` — carried objects, story flags, the hint ladder.
- `game/src/scenes.js` — the three scenes and their hotspots.
- `game/src/dialogue.js` — Mara, Biscuit (with memory), the logbook.
- `game/src/puzzles.js` — every hotspot action and the lamp sequence.
- `game/src/paint-*.js` — the painted scenes, figures, and item icons.
- `game/src/ui.js`, `game/src/input.js`, `game/src/audio.js` — dialogue UI,
  mouse/keyboard, synthesized sound.
- `game/src/shots.js` — screenshot staging (`?shot=cover|cliff|lamp|end`).
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json`.

## Hand in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed.
