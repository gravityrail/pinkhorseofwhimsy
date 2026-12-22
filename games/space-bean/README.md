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

- `src/data.js`: missions, waves and radio lines. `src/sim.js`: all the rules, with no drawing, so tests can fly whole missions. `src/paths.js`: the routes each wave flies.
- `src/real.js`: the look. Loads sculpted models, shades them, and brings the characters to life (blinking, talking, looking around). `src/rigs.json` holds each skeleton: where the bones, eyes and lips are, and the poses for waving, reaching and talking.
- `src/gfx.js`: the shared lighting, simple shapes and glow. `src/fx.js`: particles, lasers and crowds.
- `src/models.js`: which model plays which part, and how each enemy and boss moves its joints. `src/world.js`: the four places.
- `src/stage.js`: draws a mission. `src/sets.js` and `src/cinema.js`: film sets and cut scenes.
- `src/quality.js`: four graphics levels. Teslas start low, and the game lowers detail itself if frames run slow.
- `src/audio.js`: music, effects, room sounds and radio. `src/voice.js`: how open each mouth is at any moment.

## Where the art and sound come from

- **Models** (`public/art/*.glb`): Gemini draws a picture, Seed3D v3 on fal.ai sculpts it (about 1.5 million triangles), then we slim it. `tools/bake-models.mjs` does the characters and `tools/bake-light.py` (Blender) does everything else; both keep the fine detail in a surface map. `tools/pack-models.mjs` then sizes, compresses and saves it, using `tools/models.json`.
- **Skeletons**: draw characters with the mouth open, eyes wide and limbs clear of the body, so there is a real mouth to close. `tools/skin.mjs` works out which bone holds each point. The jaw swings shut from the sculpted open pose; eyeballs and eyelids are separate and added by `src/real.js`.
- **Skies and rooms** (`public/art/*.webp`): painted with Gemini and wrapped around the scene. They also light the models and show up in reflections.
- **Voices** (`public/audio/v`): ElevenLabs v4 with acting notes such as `[gasps]`. Change a line in `tools/make-voices.mjs`, run it, then run `tools/make-lipsync.mjs` so the mouths match.
- **Effects, room sounds** (`public/audio/s`, `public/audio/a`) **and music**: ElevenLabs. The songs are looped by `tools/loop-music.py`. `intro.mp3` plays once, under the opening flight.
- **Mission skies** (`public/art/sky0` to `sky3`): true 360° pictures from iris360 on fal.ai (`speridlabs/iris360-dev/fast`), given a flat painting to extend. Rooms and the house still use flat paintings, so keep the camera facing them.
- **Adding an enemy**: sculpt it with limbs apart, add its joints to `src/rigs.json`, its size to `tools/models.json`, its rules to `STATS` in `src/sim.js` and its movement to `MOVES` in `src/models.js`.

Add `?fps` to the address for a frame counter, `?gfx=0` to `?gfx=3` to force a graphics level, `?debug` for `window.__g`,
and `?robot` to let the computer fly.

**Keeping it fast:** every enemy, pickup and boss is built and warmed up before a mission starts, and there are no
three.js lights. Models that appear many times are cut to about 8,000 triangles or fewer. Adding a new kind of material or a light during play brings the stutters back.

## Publish to the arcade

```bash
npm run publish
```

This builds the game and copies it to `site/static/space-bean/`, which is what the live site serves. Commit that folder.
