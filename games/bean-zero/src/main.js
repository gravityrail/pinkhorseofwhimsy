import '@fontsource-variable/orbitron';
import './styles.css';

import { TRACKS, buildTrack } from './sim/tracks.js';
import { RaceSim } from './sim/race.js';
import { GameScene } from './render/scene.js';
import { audio } from './audio/audio.js';
import {
  initInput,
  bindTouchControls,
  pollInputs,
  setTouchVisible,
  isTouchVisible,
  setInputOverride,
} from './input/input.js';
import { GameUI, saveRaceRecord } from './ui.js';

const FIXED_DT = 1 / 60;

function ensureExitScript() {
  if (document.querySelector('script[src="/arcade/exit.js"]')) return;
  const script = document.createElement('script');
  script.src = '/arcade/exit.js';
  script.defer = true;
  document.body.appendChild(script);
}

function ensureCanvas() {
  let canvas = document.getElementById('c') || document.querySelector('canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'bz-canvas';
    canvas.setAttribute('aria-label', 'Bean Zero 3D race viewport');
    document.body.prepend(canvas);
  }
  canvas.classList.add('bz-canvas');
  return canvas;
}

function makeTitlePreviewSnapshot(trackData) {
  const f = trackData.sampleAt(0);
  return {
    trackId: trackData.id,
    state: 'countdown',
    countdownTimer: 0,
    raceTime: 0,
    laps: trackData.laps,
    cars: [
      {
        index: 0,
        id: 'bean',
        name: 'Little Bean',
        isPlayer: true,
        playerIndex: 0,
        s: f.s,
        d: 0,
        h: 0,
        x: f.x,
        y: f.y,
        z: f.z,
        tx: f.tx,
        ty: f.ty,
        tz: f.tz,
        nx: f.nx,
        ny: f.ny,
        nz: f.nz,
        bx: f.bx,
        by: f.by,
        bz: f.bz,
        relYaw: 0,
        pitch: 0,
        roll: 0,
        steer: 0,
        speed: 0,
        speedKmh: 0,
        energy: 100,
        boosting: false,
        padBoost: false,
        recharging: false,
        airborne: false,
        driftDir: 0,
        airBrake: 0,
        scraping: false,
        respawning: false,
        invuln: false,
        lap: 1,
        place: 1,
        finished: false,
        finishTime: null,
        bestLap: null,
        wrongWay: false,
        routeProgress: 0,
      },
    ],
  };
}

ensureExitScript();

const canvas = ensureCanvas();

let reducedMotion =
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typeof window.matchMedia === 'function') {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener?.('change', (e) => {
    reducedMotion = e.matches;
  });
}

const scene = new GameScene(canvas);

let mode = 'title'; // 'title' | 'race' | 'finish'
let selectedTrack = TRACKS[0]?.id || 'city';
let playerCount = 1;
const HELP_LEVELS = ['cruise', 'racer', 'ace'];
let assists = ['racer', 'racer'];
try {
  const saved = JSON.parse(localStorage.getItem('bz-help'));
  if (Array.isArray(saved)) assists = [0, 1].map((p) => (HELP_LEVELS.includes(saved[p]) ? saved[p] : 'racer'));
} catch {
  // Private browsing: keep the defaults
}
let paused = false;
let posing = false; // held still for a picture, with the scenery still moving

let trackData = buildTrack(selectedTrack);
let previewSnap = makeTitlePreviewSnapshot(trackData);
let sim = null;
let prevRaceSnap = null;
let currRaceSnap = null;

function lerpAngle(a, b, t) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

/**
 * Smoothly interpolates between two fixed-timestep race snapshots so 60/120/144Hz
 * rendering has zero fixed-step judder on hover-cars and chase cameras.
 */
function interpolateSnapshot(prev, curr, alpha) {
  if (!prev || !curr || alpha >= 0.999 || prev.cars?.length !== curr.cars?.length) {
    return curr;
  }
  const t = Math.max(0, Math.min(1, alpha));
  const cars = new Array(curr.cars.length);
  for (let i = 0; i < curr.cars.length; i++) {
    const a = prev.cars[i];
    const b = curr.cars[i];
    // Snap cleanly across respawns or large teleports
    const distSq = (b.x - a.x) ** 2 + (b.y - a.y) ** 2 + (b.z - a.z) ** 2;
    if (distSq > 400 || a.respawning !== b.respawning) {
      cars[i] = b;
      continue;
    }
    const tx = a.tx + (b.tx - a.tx) * t;
    const ty = a.ty + (b.ty - a.ty) * t;
    const tz = a.tz + (b.tz - a.tz) * t;
    const tL = Math.hypot(tx, ty, tz) || 1;
    const nx = a.nx + (b.nx - a.nx) * t;
    const ny = a.ny + (b.ny - a.ny) * t;
    const nz = a.nz + (b.nz - a.nz) * t;
    const nL = Math.hypot(nx, ny, nz) || 1;
    const bx = a.bx + (b.bx - a.bx) * t;
    const by = a.by + (b.by - a.by) * t;
    const bz = a.bz + (b.bz - a.bz) * t;
    const bL = Math.hypot(bx, by, bz) || 1;
    cars[i] = {
      ...b,
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t,
      d: a.d + (b.d - a.d) * t,
      h: a.h + (b.h - a.h) * t,
      tx: tx / tL, ty: ty / tL, tz: tz / tL,
      nx: nx / nL, ny: ny / nL, nz: nz / nL,
      bx: bx / bL, by: by / bL, bz: bz / bL,
      relYaw: lerpAngle(a.relYaw || 0, b.relYaw || 0, t),
      pitch: (a.pitch || 0) + ((b.pitch || 0) - (a.pitch || 0)) * t,
      roll: (a.roll || 0) + ((b.roll || 0) - (a.roll || 0)) * t,
      steer: (a.steer || 0) + ((b.steer || 0) - (a.steer || 0)) * t,
      speed: (a.speed || 0) + ((b.speed || 0) - (a.speed || 0)) * t,
    };
  }
  return { ...curr, cars };
}

let fps = 60;
let fpsFrames = 0;
let fpsWindowStart = performance.now();
let accumulator = 0;
let lastFrameMs = performance.now();

const uiMount = document.getElementById('ui-root') || document.body;
const ui = new GameUI(uiMount, {
  onBindTouch: (container, idx) => bindTouchControls(container, idx),
  onSelectTrack: (trackId) => {
    unlockOnGesture();
    audio.play('ui');
    selectedTrack = trackId;
    trackData = buildTrack(trackId);
    scene.loadTrack(trackData);
    ui.setTrackData(trackData);
    previewSnap = makeTitlePreviewSnapshot(trackData);
  },
  onSelectPlayers: (count) => {
    unlockOnGesture();
    audio.play('ui');
    playerCount = count === 2 ? 2 : 1;
    showTitleMenu();
  },
  onCycleHelp: (p) => {
    unlockOnGesture();
    audio.play('ui');
    assists[p] = HELP_LEVELS[(HELP_LEVELS.indexOf(assists[p]) + 1) % HELP_LEVELS.length];
    try {
      localStorage.setItem('bz-help', JSON.stringify(assists));
    } catch {
      // Not saved, still applies to this visit
    }
    showTitleMenu();
  },
  onRace: () => {
    unlockOnGesture();
    audio.play('ui');
    startRace(selectedTrack, playerCount);
  },
  onToggleMute: () => {
    unlockOnGesture();
    const nextMuted = !audio.isMuted();
    audio.setMuted(nextMuted);
    ui.setMuted(nextMuted);
    if (!nextMuted) audio.play('ui');
  },
  onPause: () => {
    if (mode === 'race') {
      if (paused) resumeRace();
      else pauseRace();
    }
  },
  onResume: () => {
    audio.play('ui');
    resumeRace();
  },
  onRestart: () => {
    unlockOnGesture();
    audio.play('ui');
    startRace(selectedTrack, playerCount);
  },
  onNextTrack: () => {
    unlockOnGesture();
    audio.play('ui');
    const idx = TRACKS.findIndex((t) => t.id === selectedTrack);
    const next = TRACKS[(idx + 1) % TRACKS.length] || TRACKS[0];
    startRace(next.id, playerCount);
  },
  onMenu: () => {
    unlockOnGesture();
    audio.play('ui');
    returnToMenu();
  },
});

function unlockOnGesture() {
  audio.unlock().then((ok) => {
    if (ok && mode === 'title' && !audio.getTelemetry().currentTrack) {
      audio.setMusic('menu');
    }
  });
}

function handleResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  scene.resize(w, h);
  ui.resize(w, h, mode === 'race' || mode === 'finish' ? playerCount : 1);
}

function loadPreviewTrack(id) {
  trackData = buildTrack(id);
  scene.loadTrack(trackData);
  ui.setTrackData(trackData);
  previewSnap = makeTitlePreviewSnapshot(trackData);
}

function returnToMenu() {
  sim = null;
  mode = 'title';
  paused = false;
  scene.setSplitScreen(1);
  scene.setMode('title');
  loadPreviewTrack(selectedTrack);
  audio.setHurry(false);
  audio.updateEngine(null, true);
  audio.setMusic('menu');
  ui.resize(window.innerWidth, window.innerHeight, 1);
  showTitleMenu();
}

function showTitleMenu() {
  ui.showTitle({
    tracks: TRACKS,
    selectedTrack,
    players: playerCount,
    muted: audio.isMuted(),
    assists,
  });
}

function startRace(trackId = selectedTrack, players = playerCount) {
  const trackDesc = TRACKS.find((t) => t.id === trackId) || TRACKS[0];
  selectedTrack = trackDesc.id;
  playerCount = players === 2 ? 2 : 1;

  trackData = buildTrack(selectedTrack);
  scene.setSplitScreen(playerCount);
  scene.setMode('race');
  scene.loadTrack(trackData);
  ui.setTrackData(trackData);

  sim = new RaceSim(selectedTrack, {
    players: playerCount,
    rivalCount: playerCount === 2 ? 8 : 9,
    laps: trackDesc.laps,
    assist: assists,
  });

  mode = 'race';
  paused = posing = false;
  accumulator = 0;
  lastFrameMs = performance.now();

  ui.resize(window.innerWidth, window.innerHeight, playerCount);
  ui.showRace(playerCount, isTouchVisible());

  audio.setHurry(false);
  audio.setMusic(selectedTrack);

  const snap = sim.getSnapshot();
  prevRaceSnap = snap;
  currRaceSnap = snap;
  ui.updateHud(snap);
  scene.render(snap, FIXED_DT, reducedMotion);
}

function pauseRace() {
  if (mode !== 'race' || paused) return;
  paused = true;
  audio.updateEngine(null, true);
  ui.showPause({ muted: audio.isMuted() });
}

function resumeRace() {
  if (mode !== 'race' || !paused) return;
  paused = false;
  lastFrameMs = performance.now();
  ui.showRace(playerCount, isTouchVisible());
}

function finishRace(snapshot) {
  if (mode === 'finish') return;
  mode = 'finish';
  paused = false;

  const p1 = snapshot.cars.find((c) => c.isPlayer && c.playerIndex === 0) || snapshot.cars[0];
  const trackDesc = TRACKS.find((t) => t.id === selectedTrack) || TRACKS[0];
  const totalTime = p1?.finishTime || snapshot.raceTime;
  const bestLap = p1?.bestLap || 0;
  const { isNewRecord, record } = saveRaceRecord(selectedTrack, totalTime, bestLap);

  audio.updateEngine(null, true);
  audio.setHurry(false);
  audio.play('win');
  audio.play('bark');
  audio.setMusic('win');

  ui.showFinish({
    track: trackDesc,
    snapshot,
    isNewRecord,
    record,
    muted: audio.isMuted(),
  });
}

function drainSimEvents(snapshot) {
  if (!sim) return;
  const events = sim.consumeEvents();
  for (const ev of events) {
    const car = Number.isInteger(ev.carIndex) ? snapshot.cars[ev.carIndex] : null;
    const isHuman = Boolean(car?.isPlayer);
    const pIdx = isHuman ? car.playerIndex : -1;

    switch (ev.type) {
      case 'count3':
        audio.play('count');
        ui.triggerCallout(-1, '3');
        break;
      case 'count2':
        audio.play('count');
        ui.triggerCallout(-1, '2');
        break;
      case 'count1':
        audio.play('count');
        ui.triggerCallout(-1, '1');
        break;
      case 'go':
        audio.play('go');
        audio.play('bark');
        ui.triggerCallout(-1, 'GO!');
        break;
      case 'finallap':
        if (isHuman || ev.carIndex === undefined) {
          audio.play('finallap');
          audio.setHurry(true);
          ui.triggerCallout(pIdx, 'FINAL LAP!');
        }
        break;
      case 'lap':
        if (isHuman) audio.play('lap');
        break;
      case 'boost':
        if (isHuman) {
          audio.play('boost');
          ui.triggerCallout(pIdx, 'BOOST!');
        }
        break;
      case 'pad':
        if (isHuman) audio.play('pad');
        break;
      case 'jump':
        if (isHuman) audio.play('jump');
        break;
      case 'land':
        if (isHuman) audio.play('land');
        break;
      case 'scrape':
        if (isHuman) audio.play('scrape');
        break;
      case 'bump':
        if (isHuman) audio.play('bump');
        break;
      case 'recharge':
        if (isHuman) audio.play('recharge');
        break;
      case 'crash':
        if (isHuman) audio.play('crash');
        break;
      case 'respawn':
        if (isHuman) audio.play('jump');
        break;
      case 'finish':
        if (snapshot.state === 'finished') {
          finishRace(snapshot);
        }
        break;
      default:
        break;
    }
  }

  if (mode === 'race' && snapshot.state === 'finished') {
    finishRace(snapshot);
  }
}

function stepSimulation(dt) {
  if (!sim || mode !== 'race' || paused) return;

  const prevSnap = currRaceSnap || sim.getSnapshot();
  prevRaceSnap = prevSnap;
  const airStates = [];
  for (let i = 0; i < playerCount; i++) {
    const pCar = prevSnap.cars.find((c) => c.isPlayer && c.playerIndex === i);
    airStates.push(Boolean(pCar?.airborne));
  }

  const inputs = pollInputs(playerCount, airStates);
  sim.step(dt, inputs);

  const nextSnap = sim.getSnapshot();
  currRaceSnap = nextSnap;
  drainSimEvents(nextSnap);
  audio.updateEngine(nextSnap.cars, paused || mode !== 'race');
  ui.updateHud(nextSnap);
}

function frame(now) {
  const rawDt = (now - lastFrameMs) / 1000;
  lastFrameMs = now;
  const dt = Math.min(0.08, Math.max(0, rawDt));

  fpsFrames++;
  const elapsedFpsMs = now - fpsWindowStart;
  if (elapsedFpsMs >= 1500) {
    fps = Math.round((fpsFrames * 1000) / elapsedFpsMs);
    fpsFrames = 0;
    fpsWindowStart = now;
  }

  if (mode === 'title') {
    // Poll gamepad so menu navigation works smoothly on title screen
    pollInputs(1, [false]);
    scene.render(previewSnap, dt, reducedMotion);
  } else if (mode === 'race') {
    if (!paused) {
      accumulator = Math.min(accumulator + dt, FIXED_DT * 4);
      while (accumulator >= FIXED_DT && mode === 'race') {
        stepSimulation(FIXED_DT);
        accumulator -= FIXED_DT;
      }
      ui.stepTimers(dt);
    } else {
      pollInputs(playerCount, []);
    }
    const rawSnap = currRaceSnap || sim?.getSnapshot() || previewSnap;
    const alpha = paused ? 1 : accumulator / FIXED_DT;
    const renderSnap = interpolateSnapshot(prevRaceSnap, rawSnap, alpha);
    scene.render(renderSnap, paused && !posing ? 0 : dt, reducedMotion);
  } else if (mode === 'finish') {
    pollInputs(1, [false]);
    const snap = sim?.getSnapshot() || previewSnap;
    scene.render(snap, dt, reducedMotion);
  }

  requestAnimationFrame(frame);
}

// Wire inputs & lifecycle events
initInput({
  gesture: unlockOnGesture,
  pause: () => {
    if (mode === 'race') {
      if (paused) resumeRace();
      else pauseRace();
    }
  },
  mute: () => {
    unlockOnGesture();
    const nextMuted = !audio.isMuted();
    audio.setMuted(nextMuted);
    ui.setMuted(nextMuted);
  },
  reset: () => {
    if (mode === 'race' && !paused) {
      startRace(selectedTrack, playerCount);
    }
  },
  nav: (dir) => ui.navigateMenu(dir),
  onTouchChange: (vis) => {
    if (mode === 'race') ui.setTouchVisible(vis);
  },
});

window.addEventListener('resize', handleResize);

document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'race' && !paused) {
    pauseRace();
  }
  audio.suspend(document.hidden);
});

for (const evt of ['pointerdown', 'keydown']) {
  window.addEventListener(evt, unlockOnGesture, { once: true, capture: true });
}

// Boot into live 3D title screen showcase
handleResize();
returnToMenu();
requestAnimationFrame(frame);

// Public debug & automated verification API (SPEC.md 4.3)
window.__bz = {
  getState() {
    return {
      mode,
      trackId: selectedTrack,
      players: playerCount,
      race: sim ? sim.getSnapshot() : null,
      audio: audio.getTelemetry(),
      fps,
    };
  },
  startRace(trackId = selectedTrack, players = 1) {
    startRace(trackId, players);
    return this.getState();
  },
  setInputOverride(playerIndex, inputOrNull) {
    setInputOverride(playerIndex, inputOrNull);
  },
  /** Parks player 1 part of the way along a stretch, for taking pictures. */
  visit(section, k = 0.5, lap = 1) {
    if (!sim) return;
    while (sim.state === 'countdown') sim.step(FIXED_DT, []);
    const car = sim.cars[0];
    car.reset(sim.track.place(section, k), 0);
    car.speed = 98;
    if (sim.track.sampleAt(car.s).fork > 1) car.d = -20;
    car._syncWorld();
    sim._meta[0].lap = sim._meta[0].highestLap = lap;
    sim._meta[0].prevS = car.s;
    sim._meta[0].routeProgress = (lap - 1) * sim.track.length + car.s;
    sim.step(FIXED_DT, []);
    sim.consumeEvents();
    prevRaceSnap = currRaceSnap = sim.getSnapshot();
    paused = posing = true;
    ui.updateHud(currRaceSnap);
    scene.camStates[0].init = false;
  },
  drawn() {
    const { render, memory } = scene.renderer.info;
    return { calls: render.calls, triangles: render.triangles, textures: memory.textures, tier: scene.tier, fps };
  },
  step(seconds = FIXED_DT) {
    if (sim && mode === 'race') {
      paused = posing = false;
      const steps = Math.max(1, Math.round(seconds / FIXED_DT));
      for (let i = 0; i < steps && mode === 'race'; i++) {
        stepSimulation(FIXED_DT);
        ui.stepTimers(FIXED_DT);
      }
      const snap = sim.getSnapshot();
      scene.render(snap, FIXED_DT, reducedMotion);
    }
    return this.getState();
  },
};
