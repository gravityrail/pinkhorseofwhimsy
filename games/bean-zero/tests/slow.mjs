// How fast is it on an old machine? Slows the processor down and draws at the lowest quality: SLOW=6 CHROME=path node tests/slow.mjs
import { chromium } from 'playwright';
const { URL: url = 'http://localhost:5231/', CHROME, SLOW = 6 } = process.env;
const browser = await chromium.launch({ executablePath: CHROME || undefined, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
// One at a time, so they do not slow each other down
for (const [track, players] of [['city', 1], ['city', 2], ['planet', 2], ['space', 2]]) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1100 } });
  await page.goto(`${url}?gfx=0`);
  await page.waitForFunction(() => window.__bz);
  await page.evaluate(([t, p]) => { window.__bz.startRace(t, p); for (let i = 0; i < p; i++) window.__bz.setInputOverride(i, { gas: 1 }); }, [track, players]);
  await page.waitForTimeout(4000);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: Number(SLOW) });
  const ms = await page.evaluate(() => new Promise((done) => {
    const gaps = []; let last = performance.now(); const end = last + 6000;
    const tick = (now) => { gaps.push(now - last); last = now; now < end ? requestAnimationFrame(tick) : done(gaps.slice(5).sort((a, b) => a - b)); };
    requestAnimationFrame(tick);
  }));
  const at = (k) => ms[Math.floor(ms.length * k)].toFixed(1);
  console.log(`${track} ${players}P at 1/${SLOW} speed: typical frame ${at(0.5)} ms, slow frame ${at(0.95)} ms`, await page.evaluate(() => JSON.stringify(window.__bz.drawn())));
  await page.close();
}
await browser.close();
