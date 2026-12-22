# Space Bean: TigerTron Rising

A rail shooter starring Space Bean, a very small dog in a very fast spaceship. Four missions, four bosses and an
animated 3D story. Built with Three.js and Vite, with no other runtime libraries. It is tuned to run smoothly on
older Tesla screens.

## Run it

```bash
npm install
npm run dev
npm test
```

## Controls

| | Touch | Keyboard and mouse | Controller |
| --- | --- | --- | --- |
| Steer | Left thumb, anywhere on the left | Arrows, WASD or mouse | Stick or D-pad |
| Fire | FIRE (auto fire is on for touch) | Space or left button | A or right trigger |
| Barrel roll, bounces shots back | ROLL | Q | B or left bumper |
| Boost, smashes small things | BOOST | Shift | X or left trigger |
| Paw bomb (again to set it off early) | BOMB | E or right button | Y or right bumper |
| Pause | ❚❚ | P or Escape | Start |

## How it fits together

- `src/data.js`: missions, waves and radio lines. `src/sim.js`: all the rules, with no drawing, so tests can fly whole missions.
- `src/gfx.js`: the one shared material, the model builder, painted skies and planets, and glow. `src/fx.js`: particles, lasers and crowds.
- `src/characters.js`, `src/models.js`: the cast, ships, bosses and scenery. `src/world.js`: the four places.
- `src/stage.js`: draws a mission. `src/sets.js` and `src/cinema.js`: film sets and cut scenes.
- `src/quality.js`: four graphics levels. Teslas start low, and the game lowers detail itself if frames run slow.
- `src/audio.js`: sound effects and made-up speech. `tools/build-music.py` renders the three songs (needs numpy and ffmpeg).

Add `?fps` to the address for a frame counter, `?gfx=0` to `?gfx=3` to force a graphics level, `?debug` for `window.__g`,
and `?robot` to let the computer fly.

**Keeping it fast:** every enemy, pickup and boss is built and warmed up before a mission starts, and there are no
three.js lights. Adding a new kind of material or a light during play brings the stutters back.

## Publish to the arcade

```bash
npm run publish
```

This builds the game and copies it to `site/static/space-bean/`, which is what the live site serves. Commit that folder.
