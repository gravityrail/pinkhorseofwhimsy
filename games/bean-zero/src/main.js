import { HOP } from './sim/surprises.js';
import '@fontsource-variable/orbitron';
import './styles.css';

import { TRACKS, buildTrack } from './sim/tracks.js';
import { RaceSim } from './sim/race.js';
import { GameScene } from './render/scene.js';
import { FINISH, FLYOVERS, OPENING } from './render/cinema.js';
import { audio } from './audio/audio.js';
import { initInput, bindTouchControls, pollInputs, isTouchVisible, setInputOverride } from './input/input.js';
import { GameUI, saveRaceRecord } from './ui.js';
import { GrandPrix, GP_TRACKS, addTrophy, rememberBone, trophies } from './flow.js';

const FIXED_DT = 1 / 60;
const HELP_LEVELS = ['cruise', 'racer', 'ace'];
const FLYOVER_SECS = 1.9; // each look at the circuit before the lights

function ensureExitScript() {
  if (document.querySelector('script[src="/arcade/exit.js"]')) return;
  const script = document.createElement('script');
  script.src = '/arcade/exit.js';
  script.defer = true;
  document.body.appendChild(script);
}
ensureExitScript();

const canvas = document.getElementById('game-canvas');
canvas.classList.add('bz-canvas');

const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)');
let reducedMotion = Boolean(calm?.matches);
calm?.addEventListener?.('change', (e) => { reducedMotion = e.matches; });

const scene = new GameScene(canvas);

// gate: waiting for the first touch · opening: the film · title: menus · brief: flying over the circuit
// race · finish: results · champion: the end of a Grand Prix
let mode = 'gate';
let selectedTrack = TRACKS[0].id;
let playerCount = 1;
let assists = ['racer', 'racer'];
try {
  const saved = JSON.parse(localStorage.getItem('bz-help'));
  if (Array.isArray(saved)) assists = [0, 1].map((p) => (HELP_LEVELS.includes(saved[p]) ? saved[p] : 'racer'));
} catch {
  // Private browsing: keep the defaults
}

let paused = false;
let posing = false; // held still for a picture, with the scenery still moving
let cup = null; // the Grand Prix being raced, if any
let sim = null;
let demo = null; // a race that drives itself, for the opening
let film = null; // { shots, index, at } while a film camera is in charge
let prevRaceSnap = null;
let currRaceSnap = null;
let titleSnap = null;
let finishClock = 0;
let lastPlace = [0, 0];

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


// ---- Loading worlds --------------------------------------------------------------------------------------------------

function loadWorld(id) {
  const track = buildTrack(id);
  scene.loadTrack(track);
  ui.setTrackData(track);
  return track;
}

/** A still grid with only Bean on it, behind the menus. */
function makeTitleSnapshot(track) {
  const still = new RaceSim(track.id, { players: 1, rivalCount: 0 });
  still.cars[0].reset(track.length - 30, 0);
  return { ...still.getSnapshot(), state: 'title' };
}

// ---- Menus -----------------------------------------------------------------------------------------------------------

const click = (then) => (...args) => {
  unlockOnGesture();
  audio.play('ui');
  then(...args);
};

const ui = new GameUI(document.getElementById('ui-root'), {
  onBindTouch: (container, idx) => bindTouchControls(container, idx),
  onStart: click(() => playOpening()),
  onSkip: click(() => skip()),
  onOpening: click(() => playOpening()),
  onGrandPrix: click(() => {
    cup = new GrandPrix(GP_TRACKS);
    startRace(cup.trackId, playerCount);
  }),
  onChooseTrack: click(() => ui.showCircuits({ tracks: TRACKS, selectedTrack })),
  onTrack: click((id) => {
    cup = null;
    startRace(id, playerCount);
  }),
  onBack: click(() => showTitleMenu()),
  onSelectPlayers: click((count) => {
    playerCount = count === 2 ? 2 : 1;
    showTitleMenu(`[data-players="${playerCount}"]`);
  }),
  onCycleHelp: click((p) => {
    assists[p] = HELP_LEVELS[(HELP_LEVELS.indexOf(assists[p]) + 1) % HELP_LEVELS.length];
    try {
      localStorage.setItem('bz-help', JSON.stringify(assists));
    } catch {
      // Not saved, still applies to this visit
    }
    showTitleMenu(`[data-help="${p}"]`);
  }),
  onToggleMute: () => toggleMute(),
  onPause: () => togglePause(),
  onResume: click(() => resumeRace()),
  onRestart: click(() => startRace(selectedTrack, playerCount, { quick: true })),
  onNext: click(() => {
    if (cup) {
      if (cup.isLast) showChampion();
      else startRace(cup.next(), playerCount);
      return;
    }
    const idx = TRACKS.findIndex((t) => t.id === selectedTrack);
    startRace(TRACKS[(idx + 1) % TRACKS.length].id, playerCount);
  }),
  onMenu: click(() => returnToMenu()),
});

function toggleMute() {
  unlockOnGesture();
  const muted = !audio.isMuted();
  audio.setMuted(muted);
  ui.setMuted(muted);
  if (!muted) audio.play('ui');
}

function unlockOnGesture() {
  audio.unlock().then((ok) => {
    if (ok && (mode === 'title' || mode === 'opening') && !audio.getTelemetry().currentTrack) audio.setMusic('menu');
  });
}

function handleResize() {
  const w = window.innerWidth, h = window.innerHeight;
  scene.resize(w, h);
  ui.resize(w, h, sim ? playerCount : 1);
}

function showTitleMenu(focus) {
  ui.showTitle({ players: playerCount, muted: audio.isMuted(), assists, cups: trophies(), focus });
}

function returnToMenu() {
  sim = demo = film = cup = null;
  paused = posing = false;
  scene.film = null;
  mode = 'title';
  scene.setSplitScreen(1);
  scene.setMode('title');
  titleSnap = makeTitleSnapshot(loadWorld(selectedTrack));
  audio.setHurry(false);
  audio.updateEngine(null, true);
  audio.setPlace(selectedTrack, 0.5);
  audio.setMusic('menu');
  ui.resize(window.innerWidth, window.innerHeight, 1);
  showTitleMenu();
}

// ---- The opening film -------------------------------------------------------------------------------------------------

/** Waits on a slow flight over the city until someone touches the screen, because browsers allow no sound before that. */
function showGate() {
  mode = 'gate';
  loadWorld('city');
  scene.setMode('title');
  startDemo('city', 'avenue');
  film = { shots: [{ type: 'fly', at: 'bridge', k: [0, 0.9], d: [-12, 10], h: [26, 18], look: 120, secs: 26, shake: 0 }], index: 0, at: 0, loop: true };
  cutTo();
  ui.showGate();
}

function startDemo(trackId, section, hero = 'bean') {
  demo = new RaceSim(trackId, { players: 1, assist: 'ace', demo: true, laps: 99 });
  demo.stage(section, hero);
  prevRaceSnap = currRaceSnap = demo.getSnapshot();
}

function playOpening() {
  if (reducedMotion) {
    returnToMenu();
    return;
  }
  mode = 'opening';
  sim = null;
  scene.setSplitScreen(1);
  scene.setMode('race');
  audio.setMusic('menu');
  playScene(0);
}

function playScene(index) {
  const part = OPENING[index];
  if (!part) {
    returnToMenu();
    ui.slamTitle();
    audio.say('title', 5, 0);
    audio.play('boost');
    return;
  }
  ui.blink(() => {
    if (mode !== 'opening') return;
    if (scene.trackData?.id !== part.track) loadWorld(part.track);
    startDemo(part.track, part.from);
    film = { shots: part.shots, index: 0, at: 0, scene: index };
    cutTo();
    ui.showFilm(part.line);
    audio.setPlace(part.track, 0.9);
    audio.say(part.voice, 5, 0);
  });
}

/** Cuts to the film's current shot at once, so the camera always has one. */
function cutTo() {
  const shot = film.shots[film.index];
  scene.film = { cut: true, shot, k: 0, who: shot.who || film.who || 'bean', aside: film.aside };
}

/** Moves the film on. Returns true when its last shot has ended. */
function stepFilm(dt) {
  const shot = film.shots[film.index];
  film.at += dt;
  if (film.at >= shot.secs) {
    film.at = 0;
    film.index++;
    if (film.index >= film.shots.length) {
      if (!film.loop) return true;
      film.index = 0;
    }
    const next = film.shots[film.index];
    if (next.from && demo) startDemo(scene.trackData.id, next.from, next.who);
    cutTo();
  }
  const now = film.shots[film.index];
  Object.assign(scene.film, { shot: now, k: film.at / now.secs });
  return false;
}

/** Any press moves on from whatever is being shown. */
function skip() {
  if (mode === 'gate') playOpening();
  else if (mode === 'opening') {
    audio.hush();
    returnToMenu();
    ui.slamTitle();
  } else if (mode === 'brief') beginCountdown();
}

// ---- Racing ----------------------------------------------------------------------------------------------------------

function startRace(trackId = selectedTrack, players = playerCount, { quick = false } = {}) {
  selectedTrack = (TRACKS.find((t) => t.id === trackId) || TRACKS[0]).id;
  playerCount = players === 2 ? 2 : 1;
  const track = TRACKS.find((t) => t.id === selectedTrack);

  demo = null;
  scene.setSplitScreen(playerCount);
  scene.setMode('race');
  loadWorld(selectedTrack);
  sim = new RaceSim(selectedTrack, { players: playerCount, rivalCount: playerCount === 2 ? 8 : 9, laps: track.laps, assist: assists });

  paused = posing = false;
  accumulator = 0;
  lastFrameMs = performance.now();
  lastPlace = [0, 0];
  tigerAhead = null;
  ledAt = [-99, -99];
  toldAt = [-9, -9];
  prevRaceSnap = currRaceSnap = sim.getSnapshot();

  ui.resize(window.innerWidth, window.innerHeight, playerCount);
  audio.setHurry(false);
  audio.setPlace(selectedTrack);
  audio.setMusic(selectedTrack);

  if (quick || reducedMotion) {
    beginCountdown();
    return;
  }
  mode = 'brief';
  film = { shots: FLYOVERS[selectedTrack].map((s) => ({ ...s, secs: FLYOVER_SECS })), index: 0, at: 0 };
  cutTo();
  ui.showBrief({ track, race: cup ? cup.race + 1 : 0, races: cup?.tracks.length });
  audio.say(selectedTrack, 3, 0);
}

function beginCountdown() {
  mode = 'race';
  film = scene.film = null;
  accumulator = 0;
  ui.showRace(playerCount, isTouchVisible());
  ui.updateHud(currRaceSnap);
}

const togglePause = () => (paused ? resumeRace() : pauseRace());

function pauseRace() {
  if (mode !== 'race' || paused) return;
  paused = true;
  audio.updateEngine(null, true);
  ui.showPause({ muted: audio.isMuted(), cup: Boolean(cup) });
}

function resumeRace() {
  if (mode !== 'race' || !paused) return;
  paused = false;
  lastFrameMs = performance.now();
  ui.showRace(playerCount, isTouchVisible());
}

function finishRace(snapshot) {
  if (mode !== 'race') return;
  mode = 'finish';
  finishClock = 0;
  const people = snapshot.cars.filter((c) => c.isPlayer).sort((a, b) => a.place - b.place), best = people[0], p1 = snapshot.cars[0];
  const saved = saveRaceRecord(selectedTrack, best.finishTime, Math.min(...people.map((c) => c.bestLap || Infinity)));

  audio.updateEngine(null, true);
  audio.setHurry(false);
  audio.play('win');
  audio.setMusic('win');
  audio.say(best.place === 1 ? 'win' : best.place <= 3 ? 'podium' : 'done', 5, 0);
  if (saved.isNewRecord) setTimeout(() => mode === 'finish' && audio.say('record', 5, 0), 3200);

  const standings = cup ? cup.score(snapshot.cars) : null;
  film = { shots: FINISH, index: 0, at: 0, loop: true, who: best.id, aside: true };
  cutTo();
  ui.showFinish({
    track: TRACKS.find((t) => t.id === selectedTrack), snapshot, hero: playerCount === 2 ? best : p1, ...saved,
    cup: cup && { standings, race: cup.race + 1, races: cup.tracks.length, last: cup.isLast },
  });
}

function showChampion() {
  const standings = cup.standings(), best = standings.find((r) => r.isPlayer);
  mode = 'champion';
  if (best.rank === 1) {
    addTrophy();
    audio.say(best.id === 'bean' ? 'champion' : 'win', 5, 0);
    audio.play('win');
  } else audio.say(best.rank <= 3 ? 'podium' : 'done', 5, 0);
  ui.showChampion({ standings, best });
}

// ---- Commentary and feedback ------------------------------------------------------------------------------------------

let tigerAhead = null;
let ledAt = [-99, -99]; // so swapping the lead back and forth is not announced every second
const pick = (...list) => list[Math.floor(Math.random() * list.length)];

/** Notices the moments worth shouting about. */
const jumped = [false, false];
let toldAt = [-9, -9];
function commentate(snapshot) {
  const people = snapshot.cars.filter((c) => c.isPlayer && !c.finished);
  for (const c of people) {
    const was = lastPlace[c.playerIndex];
    if (was && c.place !== was && snapshot.raceTime > 5) {
      ui.popPlace(c.playerIndex, c.place < was);
      if (c.place === 1 && snapshot.raceTime - ledAt[c.playerIndex] > 9) {
        ledAt[c.playerIndex] = snapshot.raceTime;
        ui.triggerCallout(c.playerIndex, '1ST PLACE!');
        if (c.id === 'bean') audio.say('lead', 2, 25);
      }
    }
    lastPlace[c.playerIndex] = c.place;
    // Until a player has jumped, tell them when: right over the arrows before a power-up
    if (c.hopping) jumped[c.playerIndex] = true;
    else if (!jumped[c.playerIndex] && !c.airborne && snapshot.raceTime - toldAt[c.playerIndex] > 4) {
      const { length } = sim.track, over = snapshot.surprises.powers.some((q) => q.ready && Math.abs(q.d - c.d) < 5 && Math.abs((((q.s - c.s) % length) + length) % length - HOP - 8) < 9);
      if (over) { toldAt[c.playerIndex] = snapshot.raceTime; ui.triggerCallout(c.playerIndex, 'JUMP!'); }
    }
    if (c.energy < 22 && !c.recharging) audio.say('low', 2, 22);
  }
  const bean = people.find((c) => c.id === 'bean'), tiger = snapshot.cars.find((c) => c.id === 'tiger');
  if (bean && tiger && snapshot.raceTime > 6) {
    const ahead = tiger.routeProgress > bean.routeProgress, near = Math.abs(tiger.routeProgress - bean.routeProgress) < 60;
    if (tigerAhead !== null && ahead !== tigerAhead && near) {
      if (audio.say(ahead ? pick('tiger1', 'tiger3') : pick('tiger2', 'tiger4', 'bean4', 'bean3'), 1, 20)) audio.play('pass');
    }
    tigerAhead = ahead;
  }
}

const EVENT_SOUND = { flood: 'thunder', blackout: 'powerdown', sandstorm: 'alarm', sandworm: 'rumble', meteors: 'alarm', breakup: 'crash' };
const PLAIN = { pad: 'pad', jump: 'jump', land: 'land', scrape: 'scrape', bump: 'bump', recharge: 'recharge', crash: 'crash', struck: 'crash', splash: 'splash', hop: 'hop', respawn: 'jump', lap: 'lap' };

function drainSimEvents(snapshot) {
  for (const ev of sim.consumeEvents()) {
    const car = snapshot.cars[ev.carIndex], human = Boolean(car?.isPlayer), p = human ? car.playerIndex : -1;
    if (/^count\d$/.test(ev.type)) {
      const n = ev.type.slice(5);
      audio.play('count');
      audio.say(`c${n}`, 4, 0);
      ui.triggerCallout(-1, n);
    } else if (ev.type === 'go') {
      audio.play('go');
      audio.say('go', 4, 0);
      ui.triggerCallout(-1, 'GO!');
    } else if (ev.type === 'surprise') {
      audio.play(EVENT_SOUND[ev.id] || 'alarm');
      audio.say(ev.id, 3, 0);
      ui.triggerBanner(ev.title, ev.line);
    } else if (!human) continue;
    else if (ev.type === 'finallap') {
      audio.setHurry(true);
      ui.triggerCallout(p, 'FINAL LAP!');
    } else if (ev.type === 'bone') {
      const found = rememberBone(selectedTrack, ev.bone);
      audio.play('bone');
      audio.say(found >= 3 ? 'bones' : 'bone', 2, 0);
      ui.triggerCallout(p, `GOLDEN BONE ${found}/3`);
    } else if (ev.type === 'power') {
      const [word, voice] = { turbo: ['TURBO!', 'pturbo'], shield: ['SHIELD UP!', 'pshield'], charge: ['FULL CHARGE!', 'pcharge'] }[ev.kind];
      audio.play('power');
      audio.say(voice, 2, 0);
      ui.triggerCallout(p, word);
    } else if (ev.type === 'boost') {
      audio.play('boost');
      if (car.id === 'bean' && Math.random() < 0.3) audio.say(pick('bean1', 'bean3'), 1, 18);
    } else {
      if (PLAIN[ev.type]) audio.play(PLAIN[ev.type]);
      if (ev.type === 'jump' && car.id === 'bean') audio.say('bean2', 1, 25);
      if (ev.type === 'hop' && car.id === 'bean' && Math.random() < 0.3) audio.say('bean7', 1, 14);
      if (ev.type === 'struck' && car.id === 'bean') audio.say('bean5', 1, 10);
      if (['struck', 'crash', 'splash', 'land'].includes(ev.type)) scene.jolt(p, ev.type === 'land' ? 0.35 : ev.type === 'splash' ? 0.25 : 1);
    }
  }
  if (snapshot.state === 'finished') finishRace(snapshot);
}

/** Thunder, falling rocks and the worm are heard from where the players are. */
let struckBefore = [];
function listenToWorld(snapshot) {
  if (scene.env?.takeThunder()) setTimeout(() => audio.play('thunder'), 300 + Math.random() * 900);
  const near = (h) => snapshot.cars.some((c) => c.isPlayer && Math.abs(h.s - c.s) < 260);
  snapshot.surprises.hazards.forEach((h, i) => {
    if (h.kind !== 'strike') return;
    if (h.active && !struckBefore[i] && near(h)) {
      audio.play(snapshot.surprises.event.id === 'meteors' ? 'impact' : 'roar');
      for (const c of snapshot.cars) if (c.isPlayer) scene.jolt(c.playerIndex, Math.max(0, 1 - Math.abs(h.s - c.s) / 200) * 0.7);
    }
    struckBefore[i] = h.active;
  });
}

function stepSimulation(dt) {
  if (!sim || mode !== 'race' || paused) return;
  prevRaceSnap = currRaceSnap || sim.getSnapshot();
  const air = Array.from({ length: playerCount }, (_, i) => Boolean(prevRaceSnap.cars[i]?.airborne));
  sim.step(dt, pollInputs(playerCount, air));
  currRaceSnap = sim.getSnapshot();
  commentate(currRaceSnap);
  drainSimEvents(currRaceSnap);
  audio.updateEngine(currRaceSnap.cars, mode !== 'race');
  ui.updateHud(currRaceSnap);
}

// ---- Every frame -----------------------------------------------------------------------------------------------------

let fps = 60, fpsFrames = 0, fpsWindowStart = performance.now(), accumulator = 0, lastFrameMs = performance.now();

/** Moves a race that needs no player: the opening, or the lap of honour behind the results. */
function coast(race, dt) {
  accumulator = Math.min(accumulator + dt, FIXED_DT * 4);
  while (accumulator >= FIXED_DT) {
    prevRaceSnap = currRaceSnap;
    race.step(FIXED_DT, []);
    race.consumeEvents();
    currRaceSnap = race.getSnapshot();
    accumulator -= FIXED_DT;
  }
  return interpolateSnapshot(prevRaceSnap, currRaceSnap, accumulator / FIXED_DT);
}

function frame(now) {
  const dt = Math.min(0.08, Math.max(0, (now - lastFrameMs) / 1000));
  lastFrameMs = now;
  fpsFrames++;
  if (now - fpsWindowStart >= 1500) {
    fps = Math.round((fpsFrames * 1000) / (now - fpsWindowStart));
    fpsFrames = 0;
    fpsWindowStart = now;
  }

  if (mode === 'race') {
    if (paused) pollInputs(playerCount, []);
    else {
      accumulator = Math.min(accumulator + dt, FIXED_DT * 4);
      while (accumulator >= FIXED_DT && mode === 'race') {
        stepSimulation(FIXED_DT);
        accumulator -= FIXED_DT;
      }
      ui.stepTimers(dt);
      listenToWorld(currRaceSnap);
    }
    const snap = interpolateSnapshot(prevRaceSnap, currRaceSnap, paused ? 1 : accumulator / FIXED_DT);
    scene.render(snap, paused && !posing ? 0 : dt, reducedMotion);
  } else {
    pollInputs(1, [false]);
    if (mode === 'title') scene.render(titleSnap, dt, reducedMotion);
    else if (mode === 'brief') {
      if (stepFilm(dt)) beginCountdown();
      scene.render(currRaceSnap, dt, reducedMotion);
    } else if (mode === 'finish' || mode === 'champion') {
      finishClock += dt;
      if (!reducedMotion) stepFilm(dt);
      scene.render(coast(sim, dt), dt, reducedMotion);
    } else if (film) {
      const ended = !ui.blinking && stepFilm(dt);
      scene.render(coast(demo, dt), dt, reducedMotion);
      if (ended) playScene(film.scene + 1);
    }
  }
  requestAnimationFrame(frame);
}

initInput({
  gesture: unlockOnGesture,
  pause: () => (mode === 'race' ? togglePause() : skip()),
  mute: toggleMute,
  reset: () => mode === 'race' && !paused && !cup && startRace(selectedTrack, playerCount, { quick: true }),
  nav: (dir) => (['gate', 'opening', 'brief'].includes(mode) ? dir === 'ok' && skip() : ui.navigateMenu(dir)),
  onTouchChange: (vis) => mode === 'race' && ui.setTouchVisible(vis),
});

window.addEventListener('resize', handleResize);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseRace();
  audio.suspend(document.hidden);
});
for (const evt of ['pointerdown', 'keydown']) window.addEventListener(evt, unlockOnGesture, { once: true, capture: true });

handleResize();
showGate();
requestAnimationFrame(frame);

// For tests and for taking pictures
window.__bz = {
  getState() {
    return { mode, trackId: selectedTrack, players: playerCount, race: sim ? sim.getSnapshot() : null, audio: audio.getTelemetry(), cup: cup?.standings() || null, fps };
  },
  menu: returnToMenu,
  startRace(trackId = selectedTrack, players = 1) {
    startRace(trackId, players, { quick: true });
    return this.getState();
  },
  setInputOverride,
  /** Parks player 1 part of the way along a stretch, for taking pictures. */
  visit(section, k = 0.5, lap = 1, d = 0) {
    if (!sim) return;
    while (sim.state === 'countdown') sim.step(FIXED_DT, []);
    const car = sim.cars[0];
    car.reset(sim.track.place(section, k), d);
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
    const { memory } = scene.renderer.info;
    return { ...scene.cost, textures: memory.textures, tier: scene.tier, scale: scene.renderer.getPixelRatio(), fps };
  },
  /** Runs the race forward at once, without waiting. */
  step(seconds = FIXED_DT) {
    if (mode === 'race') {
      paused = posing = false;
      for (let i = Math.max(1, Math.round(seconds / FIXED_DT)); i > 0 && mode === 'race'; i--) {
        stepSimulation(FIXED_DT);
        ui.stepTimers(FIXED_DT);
      }
    }
    return this.getState();
  },
};
