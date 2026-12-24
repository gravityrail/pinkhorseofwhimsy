// Watches the opening, menus and flyover as moving pictures: OUT=folder CHROME=path node tests/film.mjs
import { chromium } from 'playwright';
const { URL: url = 'http://localhost:5231/', OUT = '.', CHROME, W = 1180, H = 920 } = process.env;
const browser = await chromium.launch({ executablePath: CHROME || undefined, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: Number(W), height: Number(H) } });
const errors = [];
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(m.text().slice(0, 200)));
page.on('pageerror', (e) => errors.push(`PAGE ${e.message}`));
let n = 0;
const snap = (name) => page.screenshot({ path: `${OUT}/film-${String(n++).padStart(2, '0')}-${name}.jpg`, type: 'jpeg', quality: 80 });
await page.goto(url);
await page.waitForFunction(() => window.__bz);
await page.waitForTimeout(1800);
await snap('gate');
await page.click('[data-do="onStart"]');
const began = Date.now();
while (Date.now() - began < 45000 && (await page.evaluate(() => window.__bz.getState().mode)) === 'opening') {
  if (errors.length) break;
  await snap('opening');
  await page.waitForTimeout(900);
}
console.log('opening lasted', ((Date.now() - began) / 1000).toFixed(1), 's');
if (errors.length) { console.log(errors); await browser.close(); process.exit(1); }
await page.waitForTimeout(1200);
await snap('title');
await page.click('[data-action="choose"]');
await page.waitForTimeout(500);
await snap('circuits');
await page.click('[data-action="back"]');
await page.click('[data-action="gp"]');
for (let i = 0; i < 6; i++) { await page.waitForTimeout(i ? 950 : 500); await snap('brief'); }
await page.waitForTimeout(2500);
await snap('race');
console.log(await page.evaluate(() => JSON.stringify([window.__bz.drawn(), window.__bz.getState().audio])), errors.length ? errors : 'no errors');
await browser.close();
