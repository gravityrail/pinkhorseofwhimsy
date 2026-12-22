# Pink Horse Arcade

The arcade home page at [pinkhorseofwhimsy.com/arcade/](https://pinkhorseofwhimsy.com/arcade/): a 3D carousel of arcade cabinets, plus the players for retro games and ScummVM adventures. It is built for touchscreens (Tesla included), controllers and keyboards.

```bash
npm install
npm run dev            # http://localhost:5173/arcade/ (games are served from site/static)
npm test
npm run publish-site   # builds, then copies into site/static/arcade/. Commit the result.
```

| Path | What |
| --- | --- |
| `src/catalog.js` | **Every game on every shelf.** Start here to add one. |
| `src/main.js`, `src/scene.js` | The menu and its 3D carousel. |
| `src/retro.js`, `src/pads.js` | Retro player (EmulatorJS) and its touch controls. |
| `src/adventure.js` | ScummVM player. |
| `src/vault.js`, `tools/vault.mjs` | Secret games. |
| `tools/vendor.sh` | Re-creates `site/static/arcade/vendor` (emulators, ScummVM, bundled games) from pinned sources. |
| `tools/split-data.py` | Cuts big ScummVM files into pieces for GitHub and rewrites the file listings. |
| `tools/build-*` | Make the horse, the music and the cabinet pictures. |

## Controls

| | Touch | Keyboard | Controller |
| --- | --- | --- | --- |
| Choose a game | Swipe, or tap a cabinet | ← → | Stick or D-pad |
| Change shelf | Tap its name | ↑ ↓ | LB RB |
| Play | Tap the front cabinet or Play | Enter | A |
| All games | Grid button | G | Y |
| Sound | Speaker button | M | X |

In every game, and in the retro and adventure players, holding **Select + Start** for about a second returns to the arcade. Games get this from `/arcade/controls.js`, or from `/arcade/exit.js` if they handle controllers themselves.

Add `?fps` to the address to see the frame rate. The menu lowers its resolution by itself on slow machines, and becomes a plain grid without WebGL.

## Adding a game

1. Add an entry to a shelf in `src/catalog.js`: `id`, `title`, `url`, `blurb`, `color`, `color2`, `tags`.
2. Add a 512×384 picture at `public/home/art/<id>.webp`. `tools/build-art.sh` makes them from splashes.
3. `npm test && npm run publish-site`, then commit this folder and `site/static/arcade/`.

For a retro game, use `system` and `rom` in place of `url`, and put the file in `site/static/arcade/vendor/roms/`. **Only add games whose licence allows sharing.** This site and its repo are public. For games you own, use **Add Your Own** on the Retro shelf instead: they stay in that browser.

Add Your Own also takes a link. In a car, which has no file picker, a link to a `.json` list adds several at once. The host must allow requests from other sites (CORS):

```json
[{ "title": "My Game", "url": "my-game.d64", "system": "c64" }]
```

## Secret games

The Secret shelf lists games from `public/home/vault.json`, which is encrypted with a four-digit PIN. The PIN is not stored in the repo.

```bash
PIN=1234 node tools/vault.mjs list
PIN=1234 node tools/vault.mjs add '{"id":"x","title":"X","url":"/x-7f3k/","blurb":"…","color":"#ff4fa3","color2":"#ffc94a","tags":[]}'
PIN=1234 node tools/vault.mjs remove x
PIN=1234 node tools/vault.mjs change-pin 5678
```

Run `npm run publish-site` afterwards.

**This keeps out children and passers-by, not a determined person.** GitHub Pages only serves files, so nothing on a server can check the PIN:

- After five wrong tries the page makes you wait, from 30 seconds up to an hour. That is stored in the browser, so clearing its data resets it.
- Someone could download the vault and try all 10,000 PINs on their own computer.
- A hidden game's files are still public at their address and in this repo. Do not put anything truly private here.

Real protection would need a small server or service (Cloudflare Access, for example) in front of the hidden games.

## Vendored software

| What | Version | Licence |
| --- | --- | --- |
| [EmulatorJS](https://github.com/EmulatorJS/EmulatorJS) | 4.2.3 | GPL-3.0. Its cores have their own licences; Snes9x and Genesis Plus GX are for non-commercial use only. |
| [ScummVM](https://github.com/scummvm/scummvm/tree/v2026.4.0) | 2026.4.0, unmodified | GPL-3.0 (`vendor/scummvm/COPYING`) |
| Games | See `tools/vendor.sh` | In `src/catalog.js`; freeware terms are in each adventure's folder |
