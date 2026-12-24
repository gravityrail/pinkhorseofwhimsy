// Two players, four fingers at once, at Tesla Model Y screen sizes. Run against a dev or preview server:
//   URL=http://localhost:5231/ OUT=/some/folder node tests/duo-touch.mjs   (CHROME=path to use an installed browser)
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const { URL: url = 'http://localhost:5231/', OUT, CHROME } = process.env;
const browser = await chromium.launch({ executablePath: CHROME || undefined, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
async function check([width, height, gfx]) {
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: true, userAgent: 'Mozilla/5.0 (X11; GNU/Linux) AppleWebKit/537.36 Chromium/109.0.5414.119 Safari/537.36 Tesla/2024.26' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`${url}?gfx=${gfx}`);
  await page.waitForFunction(() => window.__bz);
  await page.tap('[data-do="onStart"]');
  await page.waitForTimeout(700);
  await page.tap('[data-do="onSkip"]');
  await page.tap('[data-players="2"]');
  await page.tap('[data-help="1"]');
  await page.waitForTimeout(600);
  if (OUT) await page.screenshot({ path: `${OUT}/menu-${width}.png` });
  await page.tap('[data-action="choose"]');
  await page.tap('[data-track="city"]');
  await page.waitForTimeout(500);
  await page.tap('[data-do="onSkip"]');
  await page.waitForTimeout(4200);

  const box = (p, sel) => page.locator(`[data-player="${p}"] ${sel}`).boundingBox();
  const boxes = [];
  for (const p of [0, 1]) {
    const steer = await box(p, '[data-ctrl="steer"]');
    const boost = await box(p, '[data-ctrl="boost"]');
    const drift = await box(p, '[data-ctrl="drift"]');
    const brake = await box(p, '[data-ctrl="brake"]');
    const jump = await box(p, '[data-ctrl="jump"]');
    for (const b of [steer, boost, drift, brake, jump]) {
      assert.ok(b.x >= (p * width) / 2 - 1 && b.x + b.width <= ((p + 1) * width) / 2 + 1, `player ${p + 1} controls stay on their half`);
      assert.ok(b.y + b.height <= height + 1, 'on screen');
    }
    assert.ok(steer.x + steer.width <= Math.min(drift.x, brake.x, jump.x) + 1, 'steering does not cover buttons');
    assert.ok(Math.min(drift.width, drift.height, brake.width, brake.height, jump.width, jump.height, boost.width) >= 64, 'buttons are big enough for a thumb');
    boxes.push({ steer, boost, jump });
  }
  const cdp = await ctx.newCDPSession(page);
  const mid = (b) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 });
  const [a, b] = boxes;
  const start = [mid(a.steer), mid(a.boost), mid(b.steer), mid(b.boost)].map((q, id) => ({ ...q, id }));
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: start });
  // Player 1 left, player 2 right, both still boosting
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: start.map((q) => (q.id === 0 ? { ...q, x: q.x - 30 } : q.id === 2 ? { ...q, x: q.x + 30 } : q)) });
  await page.waitForTimeout(350);
  const sticks = await page.$$eval('.bz-steer', (els) => els.map((e) => Number(e.getAttribute('aria-valuenow'))));
  const during = (await page.evaluate(() => window.__bz.getState())).race.cars;
  const picture = await page.screenshot(OUT ? { path: `${OUT}/duo-${width}.png` } : {});
  // Each half of the screen must really show the race, at full and at reduced resolution
  const light = await page.evaluate(async (data) => {
    const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
    const c = new OffscreenCanvas(40, 20).getContext('2d');
    c.drawImage(image, 0, 0, 40, 20);
    const px = c.getImageData(0, 0, 40, 20).data, half = [0, 0];
    for (let i = 0; i < 800; i++) half[i % 40 < 20 ? 0 : 1] += (px[i * 4] + px[i * 4 + 1] + px[i * 4 + 2]) / 1200;
    return half;
  }, picture.toString('base64'));
  assert.ok(light[0] > 20 && light[1] > 20 && Math.max(...light) < Math.min(...light) * 2, `both halves are drawn, got ${light}`);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(400);
  // Both players jump at the same moment
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [mid(a.jump), mid(b.jump)].map((q, id) => ({ ...q, id: id + 5 })) });
  await page.waitForTimeout(300);
  const up = (await page.evaluate(() => window.__bz.getState())).race.cars;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  assert.ok(up[0].hopping && up[1].hopping, 'both jump at once');
  // Read the sticks, not the cars: driving help may rightly turn a car away from a wall.
  assert.ok(sticks[0] < -20 && sticks[1] > 20, `sticks move apart, got ${sticks}`);
  assert.ok(during[0].d < during[1].d - 4, 'the cars go their own ways');
  assert.ok(during[0].boosting && during[1].boosting, 'both boost at once');
  assert.ok(during[0].speed > 40 && during[1].speed > 40, 'both accelerate by themselves');
  const released = await page.$$eval('.bz-steer', (els) => els.map((e) => Number(e.getAttribute('aria-valuenow'))));
  assert.deepEqual(released, [0, 0], 'letting go stops steering');
  assert.deepEqual(errors, []);
  console.log(`${width}x${height} quality ${gfx}: four fingers work, both halves drawn`, light.map(Math.round), await page.evaluate(() => JSON.stringify(window.__bz.drawn())));
  await ctx.close();
}
// Both sizes run together to save time, so this says nothing about frame rate.
try {
  await Promise.all([[1180, 920, 1], [1920, 1100, 3]].map(check));
} finally {
  await browser.close();
}
