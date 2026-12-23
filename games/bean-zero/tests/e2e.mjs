import assert from 'node:assert/strict';
import http from 'node:http';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const TEST_DIR = import.meta.dirname;
const REPO_ROOT = resolve(TEST_DIR, '../../..');
const STATIC_ROOT = resolve(REPO_ROOT, 'site/static');
const SCREENSHOT_DIR = resolve(REPO_ROOT, 'output/playwright/bean-zero');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.ico': 'image/x-icon',
};

function startStaticServer(rootDir) {
  return new Promise((resolvePromise, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
        let relPath = decodeURIComponent(reqUrl.pathname);

        // Redirect bare directory URLs without trailing slash if directory has index.html
        if (!relPath.endsWith('/')) {
          const candidateDir = resolve(rootDir, '.' + relPath);
          if (
            (candidateDir === rootDir || candidateDir.startsWith(rootDir + sep)) &&
            existsSync(candidateDir) &&
            statSync(candidateDir).isDirectory() &&
            existsSync(resolve(candidateDir, 'index.html'))
          ) {
            res.writeHead(301, { Location: `${relPath}/${reqUrl.search}` });
            res.end();
            return;
          }
        }

        if (relPath.endsWith('/')) {
          relPath += 'index.html';
        }

        const filePath = resolve(rootDir, '.' + relPath);
        if (filePath !== rootDir && !filePath.startsWith(rootDir + sep)) {
          res.writeHead(403);
          res.end('Forbidden');
          return;
        }

        if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
          res.writeHead(404);
          res.end('Not Found');
          return;
        }

        const ext = extname(filePath).toLowerCase();
        const mime = MIME_TYPES[ext] || 'application/octet-stream';
        const data = readFileSync(filePath);
        res.writeHead(200, {
          'Content-Type': mime,
          'Content-Length': data.byteLength,
          'Cache-Control': 'no-cache',
        });
        res.end(data);
      } catch (err) {
        res.writeHead(500);
        res.end(err?.message || 'Internal Server Error');
      }
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolvePromise({
        server,
        baseUrl: `http://127.0.0.1:${addr.port}`,
      });
    });
  });
}

function findChromiumExecutable() {
  try {
    const defaultPath = chromium.executablePath();
    if (defaultPath && existsSync(defaultPath)) {
      return defaultPath;
    }
  } catch {
    // Fall back to searching Playwright cache directories
  }

  const cacheRoots = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    resolve(homedir(), 'Library/Caches/ms-playwright'),
    resolve(homedir(), '.cache/ms-playwright'),
  ].filter(Boolean);

  for (const cacheDir of cacheRoots) {
    if (!existsSync(cacheDir)) continue;
    const entries = readdirSync(cacheDir).sort().reverse();
    for (const entry of entries) {
      if (entry.startsWith('chromium-')) {
        const candidates = [
          resolve(cacheDir, entry, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'),
          resolve(cacheDir, entry, 'chrome-mac/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'),
          resolve(cacheDir, entry, 'chrome-linux/chrome'),
        ];
        for (const p of candidates) {
          if (existsSync(p)) return p;
        }
      }
    }
    for (const entry of entries) {
      if (entry.startsWith('chromium_headless_shell-')) {
        const candidates = [
          resolve(cacheDir, entry, 'chrome-headless-shell-mac-arm64/chrome-headless-shell'),
          resolve(cacheDir, entry, 'chrome-headless-shell-mac/chrome-headless-shell'),
          resolve(cacheDir, entry, 'chrome-headless-shell-linux/chrome-headless-shell'),
        ];
        for (const p of candidates) {
          if (existsSync(p)) return p;
        }
      }
    }
  }

  return undefined;
}

function attachErrorCollectors(page, label) {
  const pageErrors = [];
  const consoleErrors = [];

  page.on('pageerror', (err) => {
    pageErrors.push(`[${label}] ${err?.stack || err?.message || String(err)}`);
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(`[${label}] ${msg.text()}`);
    }
  });

  return {
    pageErrors,
    consoleErrors,
    assertClean(stage) {
      assert.equal(pageErrors.length, 0, `${stage} pageErrors: ${pageErrors.join(' | ')}`);
      assert.equal(consoleErrors.length, 0, `${stage} consoleErrors: ${consoleErrors.join(' | ')}`);
    },
  };
}

async function installVirtualGamepad(page) {
  await page.evaluate(() => {
    window.__bzTestPad = {
      connected: false,
      steer: 0,
      gas: 0,
      brake: 0,
      boost: false,
    };

    const makeButtons = (pad) => {
      const btns = Array.from({ length: 16 }, () => ({ pressed: false, touched: false, value: 0 }));
      btns[6] = { pressed: pad.brake > 0.4, touched: pad.brake > 0, value: pad.brake }; // LT
      btns[7] = { pressed: pad.gas > 0.4, touched: pad.gas > 0, value: pad.gas }; // RT
      btns[2] = { pressed: Boolean(pad.boost), touched: Boolean(pad.boost), value: pad.boost ? 1 : 0 }; // X
      // Select(8) and Start(9) are ALWAYS false so /arcade/exit.js never triggers
      return btns;
    };

    navigator.getGamepads = () => {
      const pad = window.__bzTestPad;
      if (!pad || !pad.connected) return [null, null, null, null];
      return [
        {
          id: 'BeanZero Virtual Standard Gamepad',
          index: 0,
          connected: true,
          mapping: 'standard',
          timestamp: performance.now(),
          axes: [pad.steer, 0, 0, 0],
          buttons: makeButtons(pad),
        },
        null,
        null,
        null,
      ];
    };
  });
}

async function setVirtualGamepad(page, state) {
  await page.evaluate((next) => {
    window.__bzTestPad = {
      connected: Boolean(next.connected),
      steer: next.steer ?? 0,
      gas: next.gas ?? 0,
      brake: next.brake ?? 0,
      boost: Boolean(next.boost),
    };
  }, state);
}

async function driveRaceToFinish(page, trackId) {
  const result = await page.evaluate((targetTrack) => {
    const seenLaps = new Set();
    let sawFinalLapBanner = false;
    let steps = 0;
    const maxSteps = 950; // up to ~142s sim time at 0.15s/step

    while (steps < maxSteps) {
      const st = window.__bz.getState();
      const car = st.race?.cars?.find((c) => c.isPlayer && c.playerIndex === 0);
      if (car) {
        seenLaps.add(car.lap);
      }

      const calloutText = document.querySelector('[data-player="0"] .bz-callout')?.textContent || '';
      if (calloutText.includes('FINAL LAP')) {
        sawFinalLapBanner = true;
      }

      if (st.mode === 'finish' || st.race?.state === 'finished') {
        break;
      }

      if (car && st.race?.state === 'racing') {
        const steer = Math.max(-1, Math.min(1, -car.d * 0.085 - car.relYaw * 1.75));
        const useBoost = !car.airborne && car.energy > 68 && Math.abs(car.relYaw) < 0.09;
        window.__bz.setInputOverride(0, {
          steer,
          gas: 1,
          brake: 0,
          boost: useBoost,
          drift: Math.abs(car.relYaw) > 0.25,
          airBrakeL: false,
          airBrakeR: false,
          pitch: car.airborne ? 0.65 : 0,
        });
      }

      window.__bz.step(0.15);
      steps++;
    }

    window.__bz.setInputOverride(0, null);
    const finalState = window.__bz.getState();
    const p1 = finalState.race?.cars?.find((c) => c.isPlayer && c.playerIndex === 0);
    if (p1) seenLaps.add(p1.lap);

    const recordsRaw = localStorage.getItem('bz-records');
    const records = recordsRaw ? JSON.parse(recordsRaw) : null;

    return {
      steps,
      mode: finalState.mode,
      raceState: finalState.race?.state,
      raceTime: finalState.race?.raceTime,
      place: p1?.place,
      finishTime: p1?.finishTime,
      bestLap: p1?.bestLap,
      seenLaps: [...seenLaps].sort((a, b) => a - b),
      sawFinalLapBanner,
      recordSaved: Boolean(records?.[targetTrack]?.bestTime > 0),
      records,
    };
  }, trackId);

  return result;
}

async function run() {
  mkdirSync(SCREENSHOT_DIR, { recursive: true });
  const { server, baseUrl } = await startStaticServer(STATIC_ROOT);
  const executablePath = findChromiumExecutable();

  let browser;
  const summary = {
    baseUrl,
    executablePath: executablePath || 'playwright-default',
    desktop: {},
    tracks: {},
    fullRace: {},
    splitScreen: {},
    mobile: {},
    screenshots: {},
  };

  try {
    browser = await chromium.launch({
      headless: true,
      executablePath,
      args: [
        '--enable-webgl',
        '--ignore-gpu-blocklist',
      ],
    });

    // =========================================================================
    // 1. DESKTOP (1280x720) — Arcade Menu Launch -> Hero Showcase -> 3 Tracks
    // =========================================================================
    const desktopCtx = await browser.newContext({
      viewport: { width: 1280, height: 720 },
    });
    const page = await desktopCtx.newPage();
    const desktopErrors = attachErrorCollectors(page, 'desktop');

    // 1A. Open /arcade/ and launch Bean Zero via UI
    await page.goto(`${baseUrl}/arcade/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#all', { state: 'visible', timeout: 15000 });
    await page.waitForFunction(
      () => Boolean(document.querySelector('#title')?.textContent?.trim()),
      { timeout: 15000 }
    );
    desktopErrors.assertClean('arcade-load');

    // Open All Games sheet if not already visible, verify Bean Zero tile exists, and launch
    const tileLocator = page.locator('#layer button.tile', { hasText: /^Bean Zero$/ });
    if ((await tileLocator.count()) === 0) {
      await page.click('#all');
    }
    await tileLocator.first().waitFor({ state: 'visible', timeout: 10000 });
    const hasArt = await tileLocator.first().evaluate((btn) => {
      const icon = btn.querySelector('i');
      const bg = icon ? getComputedStyle(icon).backgroundImage : '';
      return bg && bg !== 'none';
    });
    assert.ok(hasArt, 'Bean Zero arcade tile must render cover art');

    await Promise.all([
      page.waitForURL('**/bean-zero/**', { timeout: 15000 }),
      tileLocator.first().click(),
    ]);

    // 1B. /bean-zero/ Title Screen, Hero Render, Audio Unlock & Hero Screenshot
    await page.waitForSelector('canvas.bz-canvas', { state: 'visible', timeout: 15000 });
    await page.waitForSelector('.bz-overlay.title [data-track="city"]', { state: 'visible', timeout: 15000 });
    await page.waitForFunction(() => Boolean(window.__bz), { timeout: 15000 });
    await page.waitForTimeout(350);

    // Trigger pointer gesture to unlock Web Audio
    await page.click('.bz-overlay.title [data-track="city"]');
    await page.waitForTimeout(350);

    const titleState = await page.evaluate(() => window.__bz.getState());
    assert.equal(titleState.mode, 'title', 'Title mode active');
    assert.equal(titleState.audio.ctxState, 'running', 'Web Audio unlocked to running after gesture');

    const heroShotPath = resolve(SCREENSHOT_DIR, 'bean-zero-hero.png');
    await page.screenshot({ path: heroShotPath });
    summary.screenshots.hero = heroShotPath;
    summary.desktop.arcadeLaunch = true;
    summary.desktop.titleAudioCtxState = titleState.audio.ctxState;
    desktopErrors.assertClean('bean-zero-title');

    // Install virtual Gamepad API override (never holds Select+Start)
    await installVirtualGamepad(page);

    // 1C. Race all 3 tracks: Gamepad API + Audio Telemetry + Environment Screenshots
    for (const trackId of ['city', 'planet', 'space']) {
      // Ensure we are on title screen
      const isTitle = await page.evaluate(() => window.__bz.getState().mode === 'title');
      if (!isTitle) {
        await page.click('[data-action="pause"]');
        await page.click('[data-action="menu"]');
        await page.waitForSelector('.bz-overlay.title', { state: 'visible' });
      }

      await page.click(`[data-track="${trackId}"]`);
      await page.click('[data-action="race"]');
      await page.waitForFunction(
        (tid) => {
          const st = window.__bz.getState();
          return st.mode === 'race' && st.trackId === tid;
        },
        trackId,
        { timeout: 10000 }
      );

      // Step through 3s countdown so race enters 'racing'
      const afterCountdown = await page.evaluate(() => window.__bz.step(3.5));
      assert.equal(afterCountdown.race.state, 'racing', `${trackId} must enter racing state`);

      await page.waitForTimeout(150);
      const baseline = await page.evaluate(() => {
        const st = window.__bz.getState();
        const car = st.race.cars.find((c) => c.isPlayer && c.playerIndex === 0);
        return {
          s: car.s,
          stepCount: st.audio.musicStepCount,
          engineHz: st.audio.engineHz,
        };
      });

      // Drive with Gamepad API (RT gas + slight steering, real animation frames)
      await setVirtualGamepad(page, { connected: true, steer: 0.16, gas: 1.0, boost: false });
      await page.waitForFunction(
        () => {
          const car = window.__bz.getState().race?.cars?.find((c) => c.isPlayer && c.playerIndex === 0);
          return Boolean(car && car.speedKmh > 220);
        },
        { timeout: 10000 }
      );
      await page.waitForTimeout(180);

      const postDrive = await page.evaluate(() => {
        const st = window.__bz.getState();
        const car = st.race.cars.find((c) => c.isPlayer && c.playerIndex === 0);
        return {
          speedKmh: car.speedKmh,
          s: car.s,
          engineHz: st.audio.engineHz,
        };
      });
      assert.ok(postDrive.speedKmh > 200, `${trackId} gamepad RT must accelerate > 200 km/h (got ${postDrive.speedKmh})`);
      assert.notEqual(postDrive.s, baseline.s, `${trackId} track progress s must advance`);

      // Trigger Boost via Gamepad X(2)
      await setVirtualGamepad(page, { connected: true, steer: 0.0, gas: 1.0, boost: true });
      await page.waitForFunction(
        () => window.__bz.getState().audio.lastSfx === 'boost',
        { timeout: 10000 }
      );
      await page.waitForTimeout(180);

      const postBoost = await page.evaluate(() => window.__bz.getState());
      assert.equal(postBoost.audio.ctxState, 'running', `${trackId} audio ctxState running`);
      assert.equal(postBoost.audio.currentTrack, trackId, `${trackId} currentTrack matches`);
      assert.ok(
        postBoost.audio.musicStepCount > baseline.stepCount,
        `${trackId} musicStepCount advanced (${baseline.stepCount} -> ${postBoost.audio.musicStepCount})`
      );
      assert.ok(postBoost.audio.energyAvg > 0, `${trackId} audio energyAvg > 0 (got ${postBoost.audio.energyAvg})`);
      assert.equal(postBoost.audio.lastSfx, 'boost', `${trackId} boost updates lastSfx='boost'`);
      assert.ok(
        postBoost.audio.engineHz > postDrive.engineHz,
        `${trackId} boost raises engineHz (${postDrive.engineHz} -> ${postBoost.audio.engineHz})`
      );

      await setVirtualGamepad(page, { connected: false, steer: 0, gas: 0, boost: false });

      // Test Mute toggle via UI ([data-action="mute"] inside Pause menu)
      await page.click('[data-action="pause"]');
      await page.waitForSelector('[data-action="mute"]', { state: 'visible' });
      await page.click('[data-action="mute"]');
      await page.waitForFunction(
        () => {
          const a = window.__bz.getState().audio;
          return a.muted === true && a.energyAvg === 0;
        },
        { timeout: 5000 }
      );

      const mutedAudio = await page.evaluate(() => window.__bz.getState().audio);
      assert.equal(mutedAudio.muted, true, `${trackId} mute sets muted=true`);
      assert.equal(mutedAudio.energyAvg, 0, `${trackId} mute drives energyAvg=0 (got ${mutedAudio.energyAvg})`);

      // Unmute and resume
      await page.click('[data-action="mute"]');
      await page.click('[data-action="resume"]');
      await page.waitForFunction(
        () => {
          const a = window.__bz.getState().audio;
          return a.muted === false && a.energyAvg > 0;
        },
        { timeout: 5000 }
      );

      const unmutedAudio = await page.evaluate(() => window.__bz.getState().audio);
      assert.equal(unmutedAudio.muted, false, `${trackId} unmute restores muted=false`);
      assert.ok(unmutedAudio.energyAvg > 0, `${trackId} unmute restores energyAvg > 0`);

      // Cruise cleanly into scenic mid-track stretch at high speed for environment screenshot
      const scenicSecs = trackId === 'space' ? 5.2 : trackId === 'planet' ? 4.4 : 3.8;
      await page.evaluate((secs) => {
        const steps = Math.round(secs / 0.1);
        for (let i = 0; i < steps; i++) {
          const st = window.__bz.getState();
          const car = st.race.cars.find((c) => c.isPlayer && c.playerIndex === 0);
          if (car) {
            const steer = Math.max(-1, Math.min(1, -car.d * 0.12 - car.relYaw * 2.2));
            window.__bz.setInputOverride(0, {
              steer,
              gas: 1,
              boost: i > steps - 14 && car.energy > 30,
            });
          }
          window.__bz.step(0.1);
        }
        window.__bz.setInputOverride(0, null);
      }, scenicSecs);

      const shotPath = resolve(SCREENSHOT_DIR, `track-${trackId}.png`);
      await page.screenshot({ path: shotPath });
      summary.screenshots[trackId] = shotPath;

      const finalTrackSnap = await page.evaluate(() => {
        const st = window.__bz.getState();
        const car = st.race.cars.find((c) => c.isPlayer && c.playerIndex === 0);
        return { speedKmh: car.speedKmh, s: car.s, audio: st.audio, fps: st.fps };
      });

      summary.tracks[trackId] = {
        gamepadSpeedKmh: postDrive.speedKmh,
        ctxState: postBoost.audio.ctxState,
        currentTrack: postBoost.audio.currentTrack,
        musicStepCount: postBoost.audio.musicStepCount,
        musicStepDelta: postBoost.audio.musicStepCount - baseline.stepCount,
        energyAvg: postBoost.audio.energyAvg,
        peakByte: postBoost.audio.peakByte,
        lastSfx: postBoost.audio.lastSfx,
        preBoostEngineHz: postDrive.engineHz,
        boostEngineHz: postBoost.audio.engineHz,
        mutedEnergyAvg: mutedAudio.energyAvg,
        unmutedEnergyAvg: unmutedAudio.energyAvg,
        scenicSpeedKmh: finalTrackSnap.speedKmh,
        fps: finalTrackSnap.fps,
      };

      desktopErrors.assertClean(`track-${trackId}`);
    }

    // 1D. Complete a full 3-lap race to 'finished', test Finish/Podium & Next Track / Race Again
    await page.click('[data-action="pause"]');
    await page.click('[data-action="menu"]');
    await page.waitForSelector('.bz-overlay.title', { state: 'visible' });
    await page.click('[data-track="city"]');
    await page.click('[data-action="race"]');
    await page.waitForFunction(() => window.__bz.getState().mode === 'race');

    const race1 = await driveRaceToFinish(page, 'city');
    assert.equal(race1.raceState, 'finished', 'Complete 3-lap race reaches finished state');
    assert.equal(race1.mode, 'finish', 'UI switches to finish mode');
    assert.deepEqual(race1.seenLaps, [1, 2, 3], 'Laps progress 1 -> 2 -> 3');
    assert.ok(race1.sawFinalLapBanner, 'FINAL LAP! callout appeared');
    assert.ok(race1.recordSaved, 'localStorage bz-records saved track record');

    // Verify Finish/Podium overlay rendered
    await page.waitForSelector('[role="dialog"][aria-label="Race Results"] .bz-standings', { state: 'visible' });
    const standingsCount = await page.locator('.bz-standing-row').count();
    assert.equal(standingsCount, 10, 'Finish standings show all 10 racers');

    // Click "Race Again" on Finish overlay and verify restart works
    await page.click('[data-action="restart"]');
    await page.waitForFunction(() => {
      const st = window.__bz.getState();
      return st.mode === 'race' && st.trackId === 'city' && st.race?.state === 'countdown';
    });

    // Finish again and click "Next Track" on Finish overlay
    const race2 = await driveRaceToFinish(page, 'city');
    assert.equal(race2.raceState, 'finished', 'Second race completes cleanly');
    await page.waitForSelector('[data-action="next-track"]', { state: 'visible' });
    await page.click('[data-action="next-track"]');
    await page.waitForFunction(() => {
      const st = window.__bz.getState();
      return st.mode === 'race' && st.trackId === 'planet';
    });

    summary.fullRace = {
      trackId: 'city',
      laps: race1.seenLaps,
      sawFinalLapBanner: race1.sawFinalLapBanner,
      finishTime: race1.finishTime,
      bestLap: race1.bestLap,
      place: race1.place,
      recordSaved: race1.recordSaved,
      raceAgainTested: true,
      nextTrackTo: 'planet',
    };
    desktopErrors.assertClean('full-race-finish');

    // 1E. 2-Player Split-Screen test
    await page.click('[data-action="pause"]');
    await page.click('[data-action="menu"]');
    await page.waitForSelector('.bz-overlay.title', { state: 'visible' });
    await page.click('[data-players="2"]');
    await page.click('[data-action="race"]');

    await page.waitForFunction(() => {
      const st = window.__bz.getState();
      return st.mode === 'race' && st.players === 2;
    });

    const splitCheck = await page.evaluate(() => {
      window.__bz.step(4.0);
      const st = window.__bz.getState();
      const playerCars = st.race.cars.filter((c) => c.isPlayer);
      const p0 = document.querySelector('[data-player="0"]');
      const p1 = document.querySelector('[data-player="1"]');
      const r0 = p0?.getBoundingClientRect();
      const r1 = p1?.getBoundingClientRect();
      return {
        playerCarCount: playerCars.length,
        raceState: st.race.state,
        p0Visible: Boolean(p0 && !p0.hidden && r0 && r0.width > 100 && r0.height > 100),
        p1Visible: Boolean(p1 && !p1.hidden && r1 && r1.width > 100 && r1.height > 100),
        nonOverlapping: Boolean(r0 && r1 && r0.right <= r1.left + 2),
      };
    });

    assert.equal(splitCheck.playerCarCount, 2, '2P mode has 2 player cars');
    assert.equal(splitCheck.raceState, 'racing', '2P mode enters racing');
    assert.ok(splitCheck.p0Visible && splitCheck.p1Visible, 'Both P1 and P2 HUD panes visible');
    assert.ok(splitCheck.nonOverlapping, 'P1 and P2 split-screen panes do not overlap');
    summary.splitScreen = splitCheck;
    summary.desktop.pageErrors = desktopErrors.pageErrors.length;
    summary.desktop.consoleErrors = desktopErrors.consoleErrors.length;
    desktopErrors.assertClean('split-screen-2p');

    await desktopCtx.close();

    // =========================================================================
    // 2. MOBILE (390x844, hasTouch: true, isMobile: true) — Touch & Viewport
    // =========================================================================
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: 2,
    });
    const mPage = await mobileCtx.newPage();
    const mobileErrors = attachErrorCollectors(mPage, 'mobile');

    await mPage.goto(`${baseUrl}/bean-zero/`, { waitUntil: 'domcontentloaded' });
    await mPage.waitForSelector('.bz-overlay.title [data-action="race"]', { state: 'visible', timeout: 15000 });
    await mPage.waitForFunction(() => Boolean(window.__bz), { timeout: 15000 });

    const mobileTitleOverflow = await mPage.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    assert.ok(
      mobileTitleOverflow.scrollWidth <= mobileTitleOverflow.innerWidth,
      `Mobile title no horizontal overflow (${mobileTitleOverflow.scrollWidth} <= ${mobileTitleOverflow.innerWidth})`
    );

    // Start race on mobile (trusted tap unlocks audio too)
    await mPage.tap('[data-action="race"]');
    await mPage.waitForFunction(() => window.__bz.getState().mode === 'race', { timeout: 10000 });
    await mPage.evaluate(() => window.__bz.step(3.5));

    // Verify no horizontal overflow and all touch controls >= 44x44px inside viewport
    const touchLayout = await mPage.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const ctrls = [...document.querySelectorAll('[data-player="0"] [data-ctrl]')];
      const boxes = ctrls.map((el) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {
          ctrl: el.dataset.ctrl,
          visible: cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0,
          width: Math.round(r.width),
          height: Math.round(r.height),
          left: Math.round(r.left),
          top: Math.round(r.top),
          right: Math.round(r.right),
          bottom: Math.round(r.bottom),
          inViewport: r.left >= 0 && r.top >= 0 && r.right <= vw + 0.5 && r.bottom <= vh + 0.5,
        };
      });
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: vw,
        boxes,
      };
    });

    assert.ok(
      touchLayout.scrollWidth <= touchLayout.innerWidth,
      `Mobile race no horizontal overflow (${touchLayout.scrollWidth} <= ${touchLayout.innerWidth})`
    );
    assert.ok(touchLayout.boxes.length >= 5, 'All mobile touch controls rendered');
    for (const b of touchLayout.boxes) {
      assert.ok(b.visible, `Touch control ${b.ctrl} visible`);
      assert.ok(b.width >= 44 && b.height >= 44, `Touch control ${b.ctrl} >= 44x44 (got ${b.width}x${b.height})`);
      assert.ok(b.inViewport, `Touch control ${b.ctrl} inside viewport (${JSON.stringify(b)})`);
    }

    const beforeTouch = await mPage.evaluate(() => {
      const car = window.__bz.getState().race.cars.find((c) => c.isPlayer && c.playerIndex === 0);
      return { d: car.d, relYaw: car.relYaw, speedKmh: car.speedKmh };
    });

    // Dispatch multi-touch PointerEvents on GO, steering pad (drag right), and BOOST
    await mPage.evaluate(() => {
      const gasEl = document.querySelector('[data-player="0"] [data-ctrl="gas"]');
      const steerEl = document.querySelector('[data-player="0"] [data-ctrl="steer"]');
      const boostEl = document.querySelector('[data-player="0"] [data-ctrl="boost"]');

      const gRect = gasEl.getBoundingClientRect();
      const sRect = steerEl.getBoundingClientRect();
      const bRect = boostEl.getBoundingClientRect();

      const sx = sRect.left + sRect.width / 2;
      const sy = sRect.top + sRect.height / 2;

      gasEl.dispatchEvent(
        new PointerEvent('pointerdown', {
          bubbles: true,
          cancelable: true,
          pointerId: 101,
          pointerType: 'touch',
          clientX: gRect.left + gRect.width / 2,
          clientY: gRect.top + gRect.height / 2,
        })
      );

      steerEl.dispatchEvent(
        new PointerEvent('pointerdown', {
          bubbles: true,
          cancelable: true,
          pointerId: 102,
          pointerType: 'touch',
          clientX: sx,
          clientY: sy,
        })
      );
      steerEl.dispatchEvent(
        new PointerEvent('pointermove', {
          bubbles: true,
          cancelable: true,
          pointerId: 102,
          pointerType: 'touch',
          clientX: sx + 42,
          clientY: sy,
        })
      );

      boostEl.dispatchEvent(
        new PointerEvent('pointerdown', {
          bubbles: true,
          cancelable: true,
          pointerId: 103,
          pointerType: 'touch',
          clientX: bRect.left + bRect.width / 2,
          clientY: bRect.top + bRect.height / 2,
        })
      );
    });

    // Let real animation frames drive the hover-car under active multi-touch controls
    await mPage.waitForFunction(
      (prev) => {
        const car = window.__bz.getState().race?.cars?.find((c) => c.isPlayer && c.playerIndex === 0);
        return Boolean(
          car &&
          car.speedKmh > 120 &&
          (Math.abs(car.d - prev.d) > 0.1 || Math.abs(car.relYaw - prev.relYaw) > 0.05)
        );
      },
      beforeTouch,
      { timeout: 10000 }
    );
    await mPage.waitForTimeout(250);

    const afterTouch = await mPage.evaluate(() => {
      const st = window.__bz.getState();
      const car = st.race.cars.find((c) => c.isPlayer && c.playerIndex === 0);
      return {
        speedKmh: car.speedKmh,
        d: car.d,
        relYaw: car.relYaw,
        boosting: car.boosting,
        lastSfx: st.audio.lastSfx,
      };
    });

    assert.ok(afterTouch.speedKmh > 0, `Mobile touch GO+BOOST accelerates (got ${afterTouch.speedKmh} km/h)`);
    assert.ok(
      Math.abs(afterTouch.d - beforeTouch.d) > 0.1 || Math.abs(afterTouch.relYaw - beforeTouch.relYaw) > 0.05,
      `Mobile touch steering changed d/relYaw (${JSON.stringify(beforeTouch)} -> ${JSON.stringify(afterTouch)})`
    );

    const mobileShotPath = resolve(SCREENSHOT_DIR, 'mobile-race.png');
    await mPage.screenshot({ path: mobileShotPath });
    summary.screenshots.mobile = mobileShotPath;

    // Release touch gestures cleanly
    await mPage.evaluate(() => {
      const gasEl = document.querySelector('[data-player="0"] [data-ctrl="gas"]');
      const steerEl = document.querySelector('[data-player="0"] [data-ctrl="steer"]');
      const boostEl = document.querySelector('[data-player="0"] [data-ctrl="boost"]');
      gasEl.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 101, pointerType: 'touch' }));
      steerEl.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 102, pointerType: 'touch' }));
      boostEl.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 103, pointerType: 'touch' }));
    });

    summary.mobile = {
      touchControls: touchLayout.boxes,
      beforeTouch,
      afterTouch,
      scrollWidth: touchLayout.scrollWidth,
      innerWidth: touchLayout.innerWidth,
      pageErrors: mobileErrors.pageErrors.length,
      consoleErrors: mobileErrors.consoleErrors.length,
    };
    mobileErrors.assertClean('mobile-race');
    await mobileCtx.close();

    summary.passed = true;
    console.log(JSON.stringify(summary, null, 2));
  } finally {
    await browser?.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err?.stack || err);
  process.exit(1);
});
