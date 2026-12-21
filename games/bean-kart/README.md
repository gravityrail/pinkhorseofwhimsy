# Bean Kart

Bean, a very fluffy white dog, drives a go-kart around a 3D Grass Valley, California.
Vite + Three.js. Published at `/bean-kart/`.

## Modes

- **Grand Prix**: four courses on real streets against five rivals, with items and drift boosts.
- **Pasty Express**: deliver hot pasties before the clock runs out.
- **Sniff Around**: free roam. Stamp 18 landmarks, find 50 golden bones, bark at squirrels.

Each can be played in the afternoon, at sunset or during a snowy Cornish Christmas.

## Controls

| | Keyboard | Gamepad | Touch |
| --- | --- | --- | --- |
| Steer | Arrows / A D | Left stick / D-pad | Drag on the left |
| Go / brake | Up / Down or W / S | RT or A / LT or B | Automatic / on-screen button |
| Drift and hop | Space | LB / RB | On-screen button |
| Zoomies | Shift or X | X | On-screen button |
| Bark / use item | B, E or Z | Y | On-screen button |
| Reset, pause, mute | R, P or Esc, M | Start pauses | On-screen pause |

The game has its own keyboard, touch and gamepad handling, so it does not load `/arcade/controls.js`.

## Develop and publish

```bash
npm install
npm run dev
npm test
npm run publish   # builds, then replaces site/static/bean-kart/
```

Commit the refreshed `site/static/bean-kart/`: CI does not build this game.
Open `?debug` to get `window.__bk`, which includes an autopilot (`__bk.auto(seconds)`).

## The town

Streets, building footprints, creeks and ponds come from OpenStreetMap, and hills from public elevation
tiles. The converted data is committed in `public/data/`. To refresh it (needs Python with numpy and Pillow):

```bash
sh tools/fetch-map.sh
python3 tools/build-map.py
```

Building fronts, heights without data, and the hand-built landmark models are stylised rather than surveyed.
`src/town.js`, `src/kart.js` and `src/courses.js` hold the map, driving and course logic without Three.js, so
the tests run in plain Node.

## Credits

- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the ODbL. The derived `public/data/town.json` is shared under the same licence.
- Elevation: Mapzen/AWS Terrain Tiles, using USGS 3DEP data.
- Models, textures, sound effects and music are generated in code.
