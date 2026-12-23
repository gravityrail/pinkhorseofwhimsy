# Teenage Turtles

A side-scrolling 1980s arcade beat-em-up in which the heroes are ordinary turtles, moving at ordinary turtle speed. They have no weapons, no powers and no idea what is going on.
Published at `/teenage-turtles/`. Vite and Canvas 2D, with no other runtime libraries.

## How it works

The turtles cannot punch. Everybody else defeats themselves.

| You can | What it is for |
| --- | --- |
| Walk | Slowly. Step out of the way of shovels, and off ledges with a friend's leg-up |
| Hide | Weapons bounce off. Tuck in just before the hit for a PERFECT and the attacker is flattened. A kicked shell bowls over everyone it meets |
| Chomp | Ankles, ropes (with a piano on the other end), bombs, and salad blocking the road |
| Swim | In the water stage the turtles are suddenly very fast. Hide at full speed to become a torpedo |

Shovels beat shells, so staying hidden for ever does not work. Other turtles you meet wander along as friends.
There are five stages, Monday to Friday, each with its own boss, then an ending. One or two players.

## Controls

| | Keyboard, player 1 | Keyboard, player 2 | Touch | Gamepad |
| --- | --- | --- | --- | --- |
| Move | WASD (arrows too when alone) | Arrows | Stick | Left stick or D-pad |
| Hide | Space or F | K | HIDE | A, RB or RT |
| Chomp | G or X | L | CHOMP | X, B or Y |
| Pause | P or Escape | | II | Start |

The on-screen stick and buttons only show on a touchscreen. Pressing a key or a controller button hides them and gives the picture the whole screen; touching the screen brings them back. Prompts name the keys or buttons of whatever was used last.
Holding Select and Start leaves for the arcade.

## Working on it

```bash
npm install
npm run dev        # http://localhost:5221
npm test           # rules, every stage won by a bot, attack warnings, song and shot timings
npm run publish    # build into site/static/teenage-turtles/
```

Add these to the address: `?touch`, `?two`, `?stage=1` to `5`, `?bot` (it plays itself), `?fps`.

- `src/sim/` is the game itself, with no drawing: `moves.js` (enemies, attacks and their warning times), `stages.js`, `world.js` (rules) and `bot.js`. It is repeatable from a seed, so the tests can play it.
- `src/draw/` draws it. The code thinks in a picture about 300 wide and the canvas is twice that, so the art is stored at double size. `public/art/atlas.json` lists every sprite and picture.
- `src/draw/intro.js` is the opening: a small 3D stage of flat pictures with a flying camera. `src/theme.js` has the words and shots, timed to the song (150 beats a minute, so a beat is 0.4 seconds).
- `src/draw/film.js` plays the cartoon clips in `public/film/` for the opening's action shots, in time with the song. If a clip is late or the browser refuses video, the drawn shot plays instead.
- `tools/art.mjs` paints sprite sheets from `tools/art.json` (paid, needs `GOOGLE_GEMINI_API_KEY` in the root `.env`). `tools/slice.py` cuts them into sprites, using `tools/sheets.json` for the frame names and sizes. `tools/video.mjs` turns a painted key frame (the `key_` jobs) into a clip (paid, needs `FAL_KEY`).

The theme song is `public/audio/theme.mp3`. All other music and sounds are made in code.
