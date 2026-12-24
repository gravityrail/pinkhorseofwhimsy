// Films a few seconds of play as a strip of pictures: node tests/moments.mjs <track> <stretch@k@lap@side> [jump after ms]
import { chromium } from 'playwright';
const { URL: url = 'http://localhost:5231/', OUT = '.', CHROME, W = 1280, H = 800, GFX = 3, SHOTS = 9, EVERY = 130, NAME = 'moment' } = process.env;
const [track, stop, jump] = process.argv.slice(2), [at, k = 0.5, lap = 1, d = 0] = stop.split('@');
const browser = await chromium.launch({ executablePath: CHROME || undefined, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: Number(W), height: Number(H) } });
const errors = new Set();
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/AudioContext/.test(m.text()) && errors.add((m.text().match(/ERROR:.*/)?.[0] || m.text()).slice(0, 300)));
page.on('pageerror', (e) => errors.add('PAGE ' + e.message));
await page.goto(`${url}?gfx=${GFX}`);
await page.waitForFunction(() => window.__bz, null, { timeout: 8000 });
await page.evaluate((t) => window.__bz.startRace(t, 1), track);
await page.waitForTimeout(3500);
await page.evaluate(([a, q, l, x]) => { window.__bz.setInputOverride(0, { gas: 1, steer: 0 }); window.__bz.visit(a, Number(q), Number(l), Number(x)); }, [at, k, lap, d]);
await page.waitForTimeout(1300); // lets new hazards fade in
await page.evaluate(() => window.__bz.step(1 / 60));
if (jump) page.waitForTimeout(Number(jump)).then(() => page.evaluate(() => window.__bz.setInputOverride(0, { gas: 1, steer: 0, jump: true })));
const start = Date.now();
for (let i = 0; i < SHOTS; i++) {
  await page.waitForTimeout(Math.max(0, start + i * EVERY - Date.now()));
  await page.screenshot({ path: `${OUT}/${NAME}-${i}.jpg`, quality: 85, type: 'jpeg' });
}
console.log(track, stop, errors.size ? [...errors] : 'no errors', JSON.stringify(await page.evaluate(() => ({ ...window.__bz.drawn(), power: window.__bz.getState().race.cars[0].shield }))));
await browser.close();
