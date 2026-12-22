# Scibiplane

An old-timey biplane with lasers, in an endless art deco city of the future. Vite + Three.js.
Published at `/scibiplane/`. Everything (city, aircraft, textures, sounds, music) is made by code in this folder.

## How it plays

- **In the city**, police chase you in cruisers, interceptors and armoured wagons.
- **Above the rooftops** (760 m), it is flying saucers. Neither side follows you into the other's territory.
- **Pickups**: rapid fire, multi shot, power laser, nets (caught enemies tumble and explode) and repairs.
- Every third wave is a boss: the Mothership above the city, then the Police Dreadnought over the streets.
- **Stunts**: fly under a bridge for points and a full boost tank, or skim a wall to top it up.
- Barrel rolls dodge and bounce shots back. The plane leans away from walls; Cadet helps most, Ace least.

**1 Player** and **2 Players: Wingmates** fight waves; **2 Players: Dogfight** is first to five. Two players split the screen.

| | Keyboard (1P) | 2P: player 1 / player 2 | Gamepad | Touch |
| --- | --- | --- | --- | --- |
| Fly | Arrows or WASD | WASD / arrows | Left stick | Left stick |
| Fire | Space | Space / `/` | A or RT | FIRE |
| Boost | Shift | Left Shift / `.` | X or LT | BOOST |
| Net | E | E / `,` | Y or LB | NET |
| Roll | Q | Q / M | B or RB | ROLL |

P pauses, U mutes. The game has its own touch and gamepad handling, so it does not load `/arcade/controls.js`.

## Code

| File | What |
| --- | --- |
| `src/layout.js` | City plan, collision boxes, traffic lanes. The city repeats every 2200 m, so it has no edge. |
| `src/sim.js` | All the rules: flight, chasing, shooting, waves, scores. Draws nothing, so tests can play whole games. |
| `src/city.js`, `builder.js`, `facades.js` | Tower geometry and painted walls. Sign wording is in `facades.js`. |
| `src/materials.js` | Light, haze, sky, and the three city themes. |
| `src/craft.js` | Aircraft models, pilots and their colours. |
| `src/fx.js`, `audio.js`, `input.js`, `main.js` | Effects, sound, controls, screens and cameras. |
| `src/glow.js` | Neon bloom, on Medium and High graphics only. |
| `src/chatter.js` | Radio jokes from the police, aliens and Control. |
| `src/quality.js` | Graphics levels. Teslas start on Low or Medium, and Auto steps down if it runs slowly. |
| `tools/build-music.py` | Renders the two songs, one tune in two arrangements that fade with altitude. |

`?fps` shows the frame rate. `?debug` exposes `window.__sb`.

## Build and publish

```bash
npm install && npm test && npm run publish
```

`publish` builds and copies to `site/static/scibiplane/`, which must be committed: CI does not build this game.
