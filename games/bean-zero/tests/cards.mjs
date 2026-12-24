// Takes the circuit pictures for the menu: OUT=folder CHROME=path node tests/cards.mjs city:bridge@0.3 planet:slot1@0.2 ...
import { chromium } from 'playwright';
const { URL: url = 'http://localhost:5231/', OUT = '.', CHROME } = process.env;
const browser = await chromium.launch({ executablePath: CHROME || undefined, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const byTrack = Object.groupBy(process.argv.slice(2), (a) => a.split(':')[0]);
await Promise.all(Object.entries(byTrack).map(async ([track, shots]) => {
  const page = await browser.newPage({ viewport: { width: 800, height: 1000 } });
  await page.goto(`${url}?gfx=3`);
  await page.waitForFunction(() => window.__bz);
  await page.evaluate((t) => window.__bz.startRace(t), track);
  await page.addStyleTag({ content: '#ui-root{display:none}' });
  await page.waitForTimeout(2500);
  for (const shot of shots) {
    const [section, k] = shot.split(':')[1].split('@');
    await page.evaluate(([s, at]) => window.__bz.visit(s, at), [section, Number(k)]);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}/card-${track}-${section}.png` });
  }
}));
await browser.close();
