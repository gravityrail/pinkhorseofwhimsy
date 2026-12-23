# The Ferocious One

A first-person hunting, exploring and puzzle game. You are Tiger, a ginger tabby, and the back yard at twilight is a jungle.
Published at `/ferocious-one/`. Vite and Three.js, with no other runtime libraries.

## The story

The squirrels hoard everything that shines. Tonight they took the fireflies, and their queen. Free three jars, climb the great oak, face the owl, and let the queen go. There is one environment so far, the **back yard jungle**.

| Puzzle | Uses |
| --- | --- |
| A jar in a toppled flowerpot, behind dry tangles | Swipe |
| A jar on the garden table | Climb the throw on the chair, pounce to the table, knock the jar off the edge |
| The old thief's jar, in one of five hiding places | Hunting sight |
| The climb to the crown | Climb, pounce between branches, swipe a tangle |
| The owl | Swipe as it dives |

Tall grass hides Tiger from the owl. Creeping keeps squirrels calm, and catching one refills hunting sight. Twelve moon moths are an extra.

## Controls

| | Keyboard and mouse | Touch | Gamepad |
| --- | --- | --- | --- |
| Move, run, creep | WASD, Shift, C | Left thumb: push far or gently | Left stick, LT to creep |
| Look | Mouse, or left and right arrows | Right thumb, anywhere | Right stick |
| Jump | Space | JUMP | A |
| Pounce | E or right click, **or** hold jump, press forward and let go | POUNCE, or the same with JUMP | B or RB, or the same with A |
| Swipe | Left click | SWIPE | X or RT |
| Hunting sight (up to 7 seconds, recharges) | Q | SIGHT | Y or LB |
| Climb | Push forward against ivy, bark, wood or cloth | the same | the same |

## Work on it

```bash
npm install
npm run dev      # http://localhost:5211/
npm test         # the rules, and the whole story played three times
npm run publish  # builds, then replaces ../../site/static/ferocious-one/
```

Commit `site/static/ferocious-one/` too: CI does not build this game.
If edits do not show up in the dev server, start it with `CHOKIDAR_USEPOLLING=true`.

Add to the address: `?gfx=0` to `3` fixes the picture level, `?fps` shows the frame rate, `?go` skips the title, `?debug` puts the game on `window.__g`.

## How it is made

- `src/sim.js`: all the rules, with no drawing, so tests can play it. `step(dt, input)` moves everything and fills `events`.
- `src/yard.js`: the back yard as data: solid shapes, climbable places, jars, hiding places, paths. **A new environment is another file like this one**, passed to `createSim`, with its own scenery in place of `build.js`.
- `src/shapes.js`: the solid shapes used by both the rules and the planting.
- `src/light.js`: light, mist, shadows and dusk, shared by every material. `src/grow.js`: grass and leaves, and how they part. `src/build.js`: ground, fence, house. `src/things.js`: animals, paws, jars, flowers. `src/fx.js`: fireflies and flung bits. `src/view.js`: puts the picture together.
- `src/quality.js`: four picture levels. The game starts from a guess (the lowest on Teslas with the older Intel chip), and steps down only while that makes it faster.
- `src/input.js`, `src/audio.js`, `src/cinema.js`: controls, sound, and the camera flights.
- 1 unit is about Tiger's eye height. The house is at +z, the oak at −z.

## Art and sound

Everything is original and made for this game.

- **Models**: a painted picture (Gemini), sculpted (Seed3D on fal.ai, `tools/sculpt.mjs`), then baked in Blender (`tools/bake-light.py`), given bones (`tools/skin.mjs`) and packed (`tools/pack-models.mjs`).
- **Textures, leaves and skies**: prompts in `tools/pictures.json`, prepared by `tools/make-textures.py`.
- **Sound**: ElevenLabs. Prompts are in `tools/audio.json`; spoken lines are in `src/story.json`.
  ```bash
  node tools/make-audio.mjs <work> effects && python3 tools/mix-effects.py <work>
  node tools/make-audio.mjs <work> loops && node tools/make-audio.mjs <work> voice
  node tools/make-audio.mjs <work> short && node tools/make-audio.mjs <work> mix
  ```
- **Music** is joined from 30-second pieces, because this ElevenLabs account has not accepted the Eleven Music terms. Once it has, `make-audio.mjs <work> music` makes full-length songs from the prompts already in `audio.json`.
