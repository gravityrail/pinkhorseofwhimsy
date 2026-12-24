// From the start screen into a race and through pause with only a gamepad: CHROME=path node tests/pad.mjs
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const { URL: url = 'http://localhost:5231/', CHROME } = process.env;
const browser = await chromium.launch({ executablePath: CHROME || undefined, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1180, height: 920 } });
await page.addInitScript(() => {
  window.pad = { id: 'Test pad', index: 0, connected: true, mapping: 'standard', axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })), timestamp: 0 };
  navigator.getGamepads = () => [window.pad, null, null, null];
});
await page.goto(url);
await page.waitForFunction(() => window.__bz);
await page.waitForTimeout(500);
const press = async (i) => {
  for (const on of [true, false]) { await page.evaluate(([b, v]) => { window.pad.buttons[b] = { pressed: v, value: Number(v) }; }, [i, on]); await page.waitForTimeout(140); }
};
const mode = () => page.evaluate(() => window.__bz.getState().mode);
const seen = [await mode()];
for (const wait of [900, 700, 700, 4300]) { await press(0); await page.waitForTimeout(wait); seen.push(await mode()); }
assert.deepEqual(seen, ['gate', 'opening', 'title', 'brief', 'race']);
const before = await page.evaluate(() => window.__bz.getState().race.cars[0].d);
await page.evaluate(() => { window.pad.axes[0] = 1; window.pad.buttons[7] = { pressed: true, value: 1 }; });
await page.waitForTimeout(900);
const car = await page.evaluate(() => window.__bz.getState().race.cars[0]);
assert.ok(car.d > before + 2 && car.speed > 20, `steers right and goes, d ${before} to ${car.d}, speed ${car.speed}`);
await press(3);
assert.ok(await page.evaluate(() => window.__bz.getState().race.cars[0].hopping), 'Y jumps');
await press(9);
assert.ok(await page.locator('[data-action="resume"]').isVisible(), 'Start pauses');
await press(0);
assert.ok(await page.locator('[data-action="resume"]').isHidden(), 'A carries on');
console.log('gamepad works from start screen to race');
await browser.close();
