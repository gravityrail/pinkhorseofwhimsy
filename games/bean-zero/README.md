# Bean Zero

A hover racer in the spirit of the great 1990s ones. Nine of the fastest racers alive, and one very small dog.

Vite + Three.js, plain JavaScript. Source is here; the committed build in `site/static/bean-zero/` is what goes live.

## Play

- **Grand Prix**: all three circuits, points for each race, one champion.
- **Single Race**: pick a circuit, beat your time, find its three golden bones.
- **Two players**: side by side on one screen, each with their own controls and help level.

| | Player 1 | Player 2 |
| --- | --- | --- |
| Touch | Stick on the left, buttons on the right; the ship accelerates by itself | The same, on the right half |
| Keyboard, alone | Arrows or WASD, Space boost, Q and E drift | |
| Keyboard, two players | WASD, Space, Q and E | Arrows, Enter boost, `/` drift |
| Gamepad | First controller | Second controller |

P or Escape pauses, M mutes, R restarts a single race. Boosting spends the shield; the glowing strips refill it.

**Help** has three levels per player: Easy steers away from walls and slows the rivals, Racer helps a little, Ace leaves it all to you.

Every lap after the first brings something new, announced with what to do about it: a flash flood and a blackout in the city, a sandstorm and a sandworm in the desert, a meteor shower and a station breaking up in orbit.

## Work on it

```bash
npm install
npm run dev
npm test            # rules and balance, no browser needed
npm run publish     # build and copy into site/static/bean-zero
```

| Where | What |
| --- | --- |
| `src/sim/` | The race itself, with no drawing: `tracks.js` circuits, `physics.js` ships, `rivals.js`, `surprises.js` lap events, `assist.js` help levels |
| `src/render/` | `world.js` scenery, `road.js`, `ships.js`, `weather.js`, `props.js`, `cinema.js` film cameras, `quality.js` automatic quality |
| `src/main.js`, `src/ui.js`, `src/flow.js` | Screens, menus, Grand Prix points, saved records |
| `src/audio/audio.js` | Music, recorded sounds and the announcer |

`?gfx=0` to `?gfx=3` in the address fixes the starting picture quality.

### Browser checks

Start the game, then run these with `URL=` and, to keep pictures, `OUT=`. `CHROME=` uses an installed browser.

| Script | Checks |
| --- | --- |
| `tests/play.mjs` | A whole Grand Prix; `PLAYERS=2` for two players |
| `tests/duo-touch.mjs` | Four fingers at once at Tesla screen sizes, and that both halves are drawn |
| `tests/film.mjs` | The opening, menus and flyover as a sequence of pictures |
| `tests/slow.mjs` | Frame times with the processor slowed down. It does not slow the graphics chip |
| `tests/look.mjs`, `tests/cards.mjs` | Pictures of chosen places on each circuit |

## Making art and sound

These cost money and need keys in the environment: `tools/draw.mjs` (pictures, Gemini), `tools/sculpt.mjs` (models, Seed3D on fal), `tools/bake-light.py` (slims models in Blender), `tools/pack-models.mjs`, `tools/skies.mjs`, and `tools/make-sounds.mjs` (voices and effects, ElevenLabs models through fal; stock voices only).
