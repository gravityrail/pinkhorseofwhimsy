// Drives a whole Grand Prix through the real page, faster than real time: OUT=folder CHROME=path PLAYERS=1 node tests/play.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const { URL: url = 'http://localhost:5231/', OUT = '.', CHROME, PLAYERS = '1' } = process.env;
const browser = await chromium.launch({ executablePath: CHROME || undefined, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1180, height: 920 } });
const errors = [];
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text().slice(0, 200)));
page.on('pageerror', (e) => errors.push(`PAGE ${e.message}`));
page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
const snap = (name) => page.screenshot({ path: `${OUT}/play${PLAYERS}-${name}.jpg`, type: 'jpeg', quality: 82 });
const mode = () => page.evaluate(() => window.__bz.getState().mode);
await page.goto(url);
await page.waitForFunction(() => window.__bz);
await page.click('[data-do="onStart"]');
await page.waitForTimeout(900);
await page.click('[data-do="onSkip"]');
if (PLAYERS === '2') await page.click('[data-players="2"]');
await page.click('[data-action="gp"]');
for (const track of ['city', 'planet', 'space']) {
  await page.waitForTimeout(700);
  assert.equal(await mode(), 'brief');
  await page.click('[data-do="onSkip"]');
  let lap = 0, shot = 0;
  for (let i = 0; i < 160 && (await mode()) === 'race'; i++) {
    const now = await page.evaluate(() => {
      let s;
      for (let n = 0; n < 30; n++) {
        s = window.__bz.getState();
        if (s.mode !== 'race') break;
        s.race.cars.filter((c) => c.isPlayer).forEach((c, p) => window.__bz.setInputOverride(p, { gas: 1, steer: Math.max(-1, Math.min(1, -(c.d + (p ? -4 : 4)) * 0.12)), boost: c.energy > 60 }));
        window.__bz.step(0.1);
      }
      return { lap: s.race.cars[0].lap, title: s.race.surprises?.event?.id || '' };
    });
    if (now.lap !== lap) { lap = now.lap; shot = 0; }
    if (shot++ === 1) { await page.waitForTimeout(250); await snap(`${track}-lap${lap}`); }
  }
  assert.equal(await mode(), 'finish', `${track} finishes`);
  await page.waitForTimeout(2700);
  await snap(`${track}-result`);
  const cars = await page.evaluate(() => window.__bz.getState().race.cars.filter((c) => c.isPlayer).map((c) => [c.name, c.place, Math.round(c.finishTime || 0)]));
  console.log(track, JSON.stringify(cars));
  await page.click('[data-action="next-track"]');
}
await page.waitForTimeout(1200);
assert.equal(await mode(), 'champion');
await snap('champion');
console.log(errors.length ? errors : 'no errors');
await browser.close();
assert.deepEqual(errors, []);
