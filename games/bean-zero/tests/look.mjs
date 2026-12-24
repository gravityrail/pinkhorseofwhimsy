// Takes pictures all round a lap, without waiting for a race: URL=... OUT=folder CHROME=path node tests/look.mjs <track> [stretch@k ...]
import { chromium } from 'playwright';
const { URL: url = 'http://localhost:5231/', OUT = '.', CHROME, W = 1280, H = 800, GFX = 3 } = process.env;
const [track, ...stops] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: CHROME || undefined, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: Number(W), height: Number(H) } });
const errors = new Set();
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/AudioContext/.test(m.text()) && errors.add((m.text().match(/ERROR:.*/)?.[0] || m.text()).slice(0, 200)));
page.on('pageerror', (e) => errors.add('PAGE ' + e.message));
await page.goto(`${url}?gfx=${GFX}`);
await page.waitForFunction(() => window.__bz, null, { timeout: 8000 }).catch(async () => {
  console.log(track, 'did not start:', [...errors]);
  await browser.close();
  process.exit(1);
});
await page.evaluate((t) => window.__bz.startRace(t, 1), track);
await page.waitForTimeout(2500);
for (const stop of stops) {
  const [name, k = '0.5', lap = '1'] = stop.split('@');
  await page.evaluate(([n, q, l]) => window.__bz.visit(n, Number(q), Number(l)), [name, k, lap]);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/${track}-${name}-${k}-${lap}.jpg`, quality: 85, type: 'jpeg' });
}
const info = await page.evaluate(() => window.__bz.drawn());
console.log(track, JSON.stringify(info), errors.size ? [...errors] : 'no errors');
await browser.close();
