// Ties the rules, the picture, the sound and the controls together, and runs the menus.
import './style.css';
import { createSim, RULES } from './sim.js';
import yard from './yard.js';
import { View } from './view.js';
import { U } from './light.js';
import { TIERS, Tuner, guessTier } from './quality.js';
import { input, initInput, bindPads, poll, done, release, lock, unlock, kind, isTouch, setSens } from './input.js';
import * as A from './audio.js';
import STORY from './story.json';
import { flight, OPENING, TITLE, ENDING } from './cinema.js';
const $ = s => document.querySelector(s), { min, max, sin, cos, hypot, abs, PI, atan2 } = Math, q = new URLSearchParams(location.search), cl = (v, a = 0, b = 1) => max(a, min(b, v)), store = { get: k => { try { return localStorage.getItem('ferocious-' + k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem('ferocious-' + k, v); } catch { /* private window */ } } };
const canvas = $('#c'); let sim, view, tuner, mode = 'load', clock = 0, filmT = 0, film = null, said = 0, last = 0, acc = 0, fps = 0, frames = 0, fpsT = 0, playT = 0, stepAt = 0, told = {}, wordsOff = 0, hintOff = 0, hintKey = '', goalOff = 0, queue = [], bob = 0, landing = 0, buttons = [], at = 0, resumeAt = null;
/* ---------- words on screen ---------- */
const words = (s, secs) => { const w = $('#words'); if (s) w.textContent = s; w.classList.toggle('on', !!s); wordsOff = clock + secs; };
/** The storyteller says a line once per game (unless again is set). Lines wait for each other. */
function tell(n, again) { if (told[n] && !again) return; told[n] = 1; queue.push(n); }
async function talk() { if (!queue.length || talk.busy || A.talking()) return; const n = queue.shift(); talk.busy = true; const d = await Promise.race([A.speak(n), new Promise(r => setTimeout(() => r(0), 2500))]); talk.busy = false; words(STORY[n], max(d + .5, STORY[n].length * .062)); }
const KEYS = { keys: { move: 'WASD', jump: 'Space', pounce: 'E', swipe: 'Left click', sight: 'Q', run: 'Shift', up: 'W', stalk: 'C' }, touch: { move: 'Left thumb', jump: 'JUMP', pounce: 'POUNCE', swipe: 'SWIPE', sight: 'SIGHT', run: 'Push far', up: 'Push up', stalk: 'Push gently' }, pad: { move: 'Left stick', jump: 'A', pounce: 'B', swipe: 'X', sight: 'Y', run: 'Push far', up: 'Push up', stalk: 'LT' } };
const HINTS = { move: 'Explore with {move}. {run} to run.', swipe: '{swipe} to swipe the tangle away.', climb: 'Face a vine, bark or cloth and hold {up} to climb.', leap: 'Hold {jump}, press forward, then let go to pounce. Or press {pounce}.', sight: '{sight} for hunting sight. Living things glow through everything.', hide: 'Tall grass hides you from the owl.', dodge: 'Swipe as the owl reaches you, or leap aside!', push: '{swipe} to knock the jar.', stalk: 'Move slowly ({stalk}) and squirrels will not hear you.' };
function hint(k, secs = 6) { if (hintKey === k) { hintOff = max(hintOff, clock + 1.2); return; } hintKey = k; hintOff = clock + secs; $('.hint').innerHTML = HINTS[k].replace(/\{(\w+)\}/g, (_, a) => `<kbd>${KEYS[kind()][a]}</kbd>`); $('.hint').classList.add('on'); }
function goal(s) { const g = $('.goal'); g.textContent = s; g.classList.add('on'); goalOff = clock + 7; }
const GOAL = { jars: 'Free the fireflies from three jars', oak: 'Climb the Great Oak', owl: 'Drive off the owl', queen: 'Free the Firefly Queen' };
/* ---------- menus ---------- */
function menu(html, dim = true) { const m = $('#menu'); m.innerHTML = `<div class="in">${html}</div>`; m.hidden = false; m.className = mode === 'title' ? 'wide' : dim ? 'dim' : ''; buttons = [...m.querySelectorAll('button')]; at = 0; show(); for (const b of buttons) b.onclick = () => { A.start(); DO[b.dataset.do]?.(); }; }
const show = () => buttons.forEach((b, i) => b.classList.toggle('at', i === at && kind() !== 'touch')), shut = () => { $('#menu').hidden = true; buttons = []; };
const HOW = () => { const k = KEYS[kind()]; return `<table><tr><td>Move</td><td>${k.move}. ${k.run} to run, ${k.stalk.toLowerCase() === 'c' ? 'C' : k.stalk.toLowerCase()} to creep.</td></tr><tr><td>Look</td><td>${{ keys: 'Mouse, or left and right arrows', touch: 'Right thumb, anywhere', pad: 'Right stick' }[kind()]}</td></tr><tr><td>Hunting sight</td><td>${k.sight}. Creatures glow green through anything, for up to 7 seconds.</td></tr><tr><td>Pounce</td><td>${k.pounce}, or hold ${k.jump}, press forward and let go.</td></tr><tr><td>Swipe</td><td>${k.swipe}. Stuns creatures and clears grass and tangles.</td></tr><tr><td>Climb</td><td>Press forward against vines, bark, wood or cloth.</td></tr></table>`; };
const OPTS = () => `<div class="row opts"><button data-do="sound">Sound: ${A.isMuted() ? 'off' : 'on'}</button><button data-do="look">Look speed: ${['slow', 'normal', 'fast'][+(store.get('look') ?? 1)]}</button><button data-do="gfx">Graphics: ${store.get('gfx') === null ? 'automatic' : TIERS[store.get('gfx')].name.toLowerCase()}</button></div>`;
let page = 'title'; const PAGES = {
  title: () => menu(`<h1>The Ferocious One</h1><p class="sub">Twilight falls, and the back yard becomes a jungle.<br>You are Tiger.</p><div class="row"><button class="main" data-do="play">Begin</button><button data-do="how">How to play</button></div>${OPTS()}`),
  how: () => menu(`<h1>How to hunt</h1>${HOW()}<div class="row"><button class="main" data-do="back">Back</button></div>`),
  pause: () => menu(`<h1>Paused</h1>${HOW()}<div class="row"><button class="main" data-do="go">Keep hunting</button><button data-do="again">Start over</button><button data-do="arcade">Arcade</button></div>${OPTS()}`),
  end: () => { const s = sim.st, m = Math.floor(playT / 60), best = +(store.get('best') || 0); if (!best || playT < best) store.set('best', playT); menu(`<h1>The Ferocious One</h1><p class="sub">The queen is free, and the whole yard knows your name.</p><p class="score">Time: ${m}:${String(Math.floor(playT % 60)).padStart(2, '0')}<br>Squirrels surprised: ${s.caught}<br>Moon moths caught: ${s.moths} of ${sim.moths.length}</p><div class="row"><button class="main" data-do="again">Hunt again</button><button data-do="arcade">Arcade</button></div>`); },
}, go = p => { page = p; PAGES[p](); };
const DO = {
  play: () => { shut(); unlock(); startFilm('open'); }, how: () => go('how'), back: () => go(mode === 'pause' ? 'pause' : 'title'), go: () => resume(), again: () => { shut(); reset(); begin(); }, arcade: () => { location.href = '/arcade/'; }, sound: () => { A.setMuted(!A.isMuted()); go(page); },
  look: () => { const v = (+(store.get('look') ?? 1) + 1) % 3; store.set('look', v); setSens([.6, 1, 1.5][v]); go(page); }, gfx: () => { const v = store.get('gfx'); if (v === null) store.set('gfx', TIERS.length - 1); else if (+v > 0) store.set('gfx', +v - 1); else { try { localStorage.removeItem('ferocious-gfx'); } catch { /* private window */ } } setGfx(); go(page); },
};
function setGfx() { const v = q.get('gfx') ?? store.get('gfx'); const t = v !== null ? +v : guess; tuner = new Tuner(cl(t, 0, 3)); if (v !== null) tuner.done = true; if (view.ready) { view.tier = tuner.tier; view.scale = 1; view.sizes(); } }
/* ---------- the flow of the game ---------- */
function reset() { const old = sim; sim = createSim(yard, 7 + Math.floor(Math.random() * 1e6)); if (old) { view.renew(sim); } told = {}; queue = []; playT = 0; words('', 0); hintKey = ''; $('.hint').classList.remove('on'); }
function startFilm(n) { film = { open: OPENING, end: ENDING }[n]; film.name = n; filmT = 0; said = 0; mode = 'film'; document.body.classList.remove('play'); $('#film').classList.add('on'); $('#hud').hidden = $('#touch').hidden = $('#btnPause').hidden = true; $('#skip').hidden = false; A.song(n === 'open' ? 'theme' : 'end'); queue = []; words('', 0); release(); }
function endFilm() { const n = film.name; $('#black').classList.add('on'); $('#skip').hidden = true; mode = 'cut'; A.hush(); words('', 0); setTimeout(() => { $('#film').classList.remove('on'); film = null; if (n === 'open') begin(); else { mode = 'title'; $('#film').classList.remove('on'); go('end'); } $('#black').classList.remove('on'); }, 1200); }
function begin() { mode = 'play'; shut(); document.body.classList.add('play'); $('#hud').hidden = false; $('#touch').hidden = !isTouch(); $('#btnPause').hidden = false; input.yaw = sim.p.yaw; input.pitch = -.02; A.song('wander', 4); if (!isTouch() && kind() === 'keys') lock(); hud(); setTimeout(() => { if (mode === 'play') { goal(GOAL.jars); tell('start'); hint('move', 8); } }, 900); }
function pause() { if (mode === 'play') { mode = 'pause'; release(); unlock(); $('#touch').hidden = $('#btnPause').hidden = true; A.suspend(true); go('pause'); } else if (mode === 'pause') resume(); }
function resume() { shut(); mode = 'play'; $('#touch').hidden = !isTouch(); $('#btnPause').hidden = false; A.suspend(false); release(); done(); if (!isTouch() && kind() === 'keys') lock(); }
function nav(k) {
  if (mode === 'film') { if (k === 'ok' && filmT > 1) { endFilm(); return true; } return true; } if (!buttons.length) return false; if (k === 'ok') buttons[at]?.click(); else if (k === 'back') { if (page === 'how') DO.back(); else if (mode === 'pause') resume(); } else { at = (at + (k === 'left' || k === 'up' ? -1 : 1) + buttons.length) % buttons.length; show(); } return true;
}
/* ---------- what happens becomes sound, picture and words ---------- */
function react(e) {
  const p = sim.p, v = view, at = e.x !== undefined ? e : undefined; switch (e.type) {
    case 'jump': A.play('leap', { vol: .5, rate: 1.15 }); break; case 'pounce': A.play('leap', { rate: e.action ? 1 : .92 }); v.shake = max(v.shake, .25); break; case 'mantle': A.play('claw', { vol: .8 }); break;
    case 'land': if (e.hard > .15) { A.play('land', { vol: .4 + e.hard }); landing = max(landing, e.hard); if (e.tag === 'grass') v.bits.fling('grass', p.x, p.y + .3, p.z, Math.ceil(e.hard * 9), 2.5); if (e.hard > .5) v.shake = max(v.shake, e.hard * .7); } A.play('step_' + surf(e.tag), { vol: 1 }); break;
    case 'swipe': A.play('swipe'); break; case 'mow': A.play('rustle', { vol: .8 }); A.play('tear', { vol: .35, rate: 1.3 }); v.bits.fling('grass', e.x, e.y + .6, e.z, 16, 3.5, -cos(p.yaw) * e.cut * .1 * p.swipe, 0); v.trail.press(e.x, e.z, 2.1, 1, -sin(p.yaw), -cos(p.yaw), 1, 1); break;
    case 'tear': A.play('tear', { at }); v.bits.fling('leaf', e.x, e.y, e.z, 9, 3); v.bits.fling('chip', e.x, e.y, e.z, 8, 3); v.shake = .3; break; case 'cleared': A.play('crash', { at }); v.bits.fling('leaf', e.x, e.y, e.z, 26, 5); v.bits.fling('chip', e.x, e.y, e.z, 26, 5); v.shake = .5; break;
    case 'scratch': A.play(e.tag === 'stone' ? 'claw' : 'claw', { rate: e.tag === 'stone' ? 1.3 : 1 }); if (e.tag !== 'stone') v.bits.fling('chip', e.x, e.y, e.z, 5, 2); break; case 'climb': A.play('claw'); break;
    case 'blocked': tell('blocked'); hint('swipe', 7); break; case 'clink': A.play('clink', { at }); if (e.how === 'fall') tell('edge'); break; case 'sealed': A.play('clink', { at }); tell('sealed', true); break;
    case 'freed': { A.play('smash', { at }); A.play('freed'); const f = sim.L.flowers[e.count - 1]; v.flies.burst(e, { x: f[0], y: sim.L.ground(...f) + 2.7, z: f[1] }, 75); v.shake = .5; tell(['freed1', 'freed2', 'vine'][e.count - 1]); if (e.count === 1) tell('owl'); if (e.count < 3) goal(`${['', 'Two jars', 'One jar'][e.count]} left`); hud(); A.play('bloom', { delay: 5 }); break; }
    case 'vine': A.play('vine', { delay: 2 }); goal(GOAL.oak); break; case 'rustle': A.play('rustle', { at }); break; case 'empty': A.play('rustle', { at }); A.play('laugh', { at: { x: e.tx, y: 0, z: e.tz }, delay: .5, vol: 1.6 }); v.bits.fling('leaf', e.x, e.y, e.z, 8, 3); if (told.empty !== 2) { tell('empty'); told.empty = 2; } hint('sight', 6); break;
    case 'flush': A.play('chatter', { at }); v.bits.fling('leaf', e.x, e.y + .5, e.z, 12, 4); goal(e.count < 3 ? `The thief bolts! ${3 - e.count} more` : 'He dropped the jar!'); break; case 'dropped': A.play('clink', { at }); A.play('chatter', { at }); goal('He dropped the jar!'); break;
    case 'alarm': A.play('chatter', { at }); if (!told.stalk) { told.stalk = 1; hint('stalk', 6); } break; case 'notice': A.play('chatter', { at, vol: .35, rate: 1.2 }); break; case 'scurry': A.play('scurry', { at }); break; case 'stash': A.play('nibble', { at }); break;
    case 'caught': A.play('caught', { at }); v.shake = .3; hud(); break; case 'moth': A.play('moth', { at }); $('.moths').textContent = `Moon moths ${e.count} / ${e.of}`; break;
    case 'sight': A.play('sight'); break; case 'sightEnd': A.play('sight', { rate: .6, vol: .5 }); break; case 'screech': A.play('screech', { at, vol: 1.6 }); A.play('wings', { at, delay: .8 }); if (!told.dodge || sim.st.finale) { told.dodge = 1; hint('dodge', 5); } break; case 'dive': A.play('wings', { at, vol: 2 }); break;
    case 'hurt': A.play('hurt'); v.hurt = 1; v.shake = 1; $('.lives').classList.remove('ouch'); void $('.lives').offsetWidth; $('.lives').classList.add('ouch'); hint('hide', 5); hud(); break; case 'repelled': A.play('hiss'); A.play('screech', { at, rate: 1.25 }); A.play('caught', { at }); v.bits.fling('leaf', e.x, e.y, e.z, 14, 5); v.shake = .7; if (sim.st.finale && e.count < 3) goal(`${3 - e.count} more`); break;
    case 'missed': A.play('wings', { at: sim.owl }); break; case 'finale': tell('finale'); goal(GOAL.owl); A.song('hunt', 2); break; case 'beaten': tell('beaten'); goal(GOAL.queen); A.song('wander', 3); A.play('hoot', { at: sim.owl, delay: 1 }); break;
    case 'sleep': tell('start', true); hud(); $('#black').classList.add('on'); setTimeout(() => $('#black').classList.remove('on'), 500); break; case 'win': A.play('smash', { at }); A.play('freed', { vol: 1.3 }); A.play('meow', { delay: 2.4 }); v.flies.burst(e, { x: 6, y: 62, z: -40 }, 90); hud(); setTimeout(() => startFilm('end'), 900); break;
  }
}
const surf = t => ({ grass: 'grass', soil: 'soil', wood: 'wood', cloth: 'soil', stone: 'stone' }[t] || 'soil');
function hud() { $('.lives b').textContent = sim.p.lives; $('.jars').innerHTML = [0, 1, 2].map(i => `<i class="${i < sim.st.freed ? 'on' : ''}"></i>`).join('') + `<i class="queen ${sim.st.won ? 'on' : ''}"></i>`; }
/** Gentle nudges when Tiger is somewhere that needs an idea. */
function guide() {
  const { p, st, jars, thief } = sim, near = (x, z, r) => hypot(p.x - x, p.z - z) < r, j = n => jars.find(k => k.id === n); if (!j('table').free) { if (near(22, 41, 13) && p.y < 5) { tell('table'); if (near(13.5, 41.5, 7) || near(22, 41, 8)) hint('climb', 2); } if (p.y > 9.5 && near(15, 41.5, 5)) hint('leap', 2); if (p.y > 7.4 && near(27.8, 41.5, 6.4)) hint('push', 2); }
  if (thief.jar && near(-31, -7, 17)) { tell('thief'); if (!st.sighting && thief.inside && !told.sighted) { told.sighted = 1; hint('sight', 9); } } if (st.freed && st.exposed > .8 && !st.finale) hint('hide', 1.5); if (st.vine >= 1 && !st.finale && p.y < 5 && near(13, -34, 7)) hint('climb', 2); if (p.y > 16 && near(31, -28, 4)) { tell('limb'); hint('leap', 2); }
}
/* ---------- every frame ---------- */
function frame(now) {
  requestAnimationFrame(frame); const raw = min(.25, (now - last) / 1000 || 0); last = now; if (mode === 'load' || q.has('still')) return; tick(raw);
}
function tick(raw) {
  const dt = min(.05, raw); clock += dt; frames++; if ((fpsT += raw) > 1) { fps = frames / fpsT; frames = 0; fpsT = 0; if (q.has('fps')) fpsBox.textContent = `${fps.toFixed(0)} fps · ${TIERS[view.tier].name} · ${view.scale} · ${(view.r.info.render.triangles / 1e3).toFixed(0)}k`; if ((mode === 'play' || mode === 'title') && !document.hidden && tuner.feed(fps)) { view.tier = tuner.tier; view.scale = tuner.scale; view.sizes(); } }
  const i = poll(dt), { p, st } = sim; let eye;
  if (mode === 'play') {
    playT += dt; acc += dt; let n = 0; while (acc >= 1 / 90 && n++ < 6) { sim.step(1 / 90, i); done(); acc -= 1 / 90; if (sim.events.length) { for (const e of sim.events.splice(0)) react(e); } if (mode !== 'play') break; } if (n >= 6) acc = 0; guide();
    const gait = p.speed > 6.5 ? .82 : 1.25; if ((p.grounded || p.climbing) && p.speed > .8 && p.stride - stepAt > gait * (p.climbing ? .8 : 1)) { stepAt = p.stride; A.play(p.climbing ? 'claw' : 'step_' + surf(p.floor), { vol: p.climbing ? .55 : p.stalking ? .3 : p.speed > 6.5 ? 1 : .65 }); } if (p.stride < stepAt) stepAt = p.stride;
    A.listen(p.x, p.y + 1, p.z, p.yaw); A.air(st.dusk, p.grass > .4 && p.y < sim.L.ground(p.x, p.z) + 2 ? p.speed / 8 * min(1, p.grass / 1.3) : 0); A.song(st.finale && st.repelled < 3 || ['warn', 'dive'].includes(sim.owl.state) ? 'hunt' : 'wander', 2); if (!talk.busy && sim.owl.awake && Math.random() < dt * .025) A.play('hoot', { at: sim.owl, vol: 1.5 });
    const go = p.grounded ? cl(p.speed / 5) : 0; bob += (go - bob) * (1 - Math.exp(-dt * 8)); landing *= Math.exp(-dt * 7); const s = p.stride * (p.speed > 6.5 ? 1.05 : 1.45); eye = { x: p.x + cos(p.yaw) * sin(s) * .03 * bob, y: p.y + p.eye + sin(s * 2) * .035 * bob - landing * .3 + (p.climbing ? sin(p.stride * 1.75) * .04 : 0), z: p.z - sin(p.yaw) * sin(s) * .03 * bob, yaw: i.yaw, pitch: cl(i.pitch + (p.climbing ? .25 : 0), -1.4, 1.4), roll: -i.mx * .018 * go + sin(s) * .006 * bob, wide: (view.wide = (view.wide || 0) + ((p.pouncing ? 9 : p.speed > 6.5 ? 4 : p.holding ? -6 * p.charge : 0) - (view.wide || 0)) * (1 - Math.exp(-dt * 7))) };
    dials();
  } else if (mode === 'film' || mode === 'cut') { if (film) { filmT += dt; eye = flight(film.keys, min(filmT, film.long)); while (film.lines[said] && filmT > film.lines[said][0]) tell(film.lines[said++][1], true); if (mode === 'film' && filmT > film.long - 1.1) endFilm(); idle(dt); } A.air(st.dusk, 0, .8); }
  else { filmT += dt; eye = flight(TITLE.keys, filmT % TITLE.long); if (mode !== 'pause') idle(dt); A.air(st.dusk, 0, .6); if (mode === 'pause') eye = view.eye; }
  talk(); if (wordsOff && clock > wordsOff) { $('#words').classList.remove('on'); wordsOff = 0; } if (hintKey && clock > hintOff) { hintKey = ''; $('.hint').classList.remove('on'); } if (goalOff && clock > goalOff) { goalOff = 0; $('.goal').classList.remove('on'); }
  if (eye) { view.eye = eye; view.draw(eye, clock, dt, mode !== 'play' && mode !== 'pause'); }
}
/** While nobody is playing, the yard carries on by itself. */
const nobody = { mx: 0, my: 0, yaw: 0, pitch: 0 }; function idle(dt) { const y = sim.p.yaw; sim.step(min(dt, .034), { ...nobody, yaw: y }); sim.events.length = 0; }
function dials() { const { p, st, owl } = sim; $('.aim circle').style.strokeDashoffset = 113.1 * (1 - p.charge); const e = $('.eye'); e.classList.toggle('on', st.sighting); e.classList.toggle('low', st.sight < 1.5); $('.eye .fg').style.strokeDashoffset = 175.9 * (1 - st.sight / RULES.sight); const d = $('.danger'), on = owl.state === 'warn' || owl.state === 'dive'; d.classList.toggle('on', on); if (on) d.style.setProperty('--a', `${(-(atan2(-(owl.x - p.x), -(owl.z - p.z)) - input.yaw) * 180 / PI).toFixed(0)}deg`); }
/* ---------- begin ---------- */
let guess = 3, fpsBox; const gpu = (() => { try { const g = document.createElement('canvas').getContext('webgl'), e = g.getExtension('WEBGL_debug_renderer_info'); return String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); } catch { return ''; } })();
async function boot() {
  guess = guessTier(navigator.userAgent, gpu); view = {}; setGfx(); setSens([.6, 1, 1.5][+(store.get('look') ?? 1)]); view = new View(canvas, tuner.tier); sim = createSim(yard, 7); if (q.has('fps')) { fpsBox = document.body.appendChild(document.createElement('div')); fpsBox.style.cssText = 'position:fixed;left:8px;bottom:6px;font:14px monospace;background:#000a;padding:3px 7px;z-index:9'; }
  await view.build(sim, k => { $('.track i').style.width = `${k * 100}%`; }); view.ready = true; if (q.has('debug')) window.__g = { get sim() { return sim; }, view, input, tick, begin, U, startFilm, get mode() { return mode; }, get fps() { return fps; }, yard, react, A };
  initInput(canvas, { nav, pause, mute: () => A.setMuted(!A.isMuted()), playing: () => mode === 'play', unlocked: () => { if (mode === 'play') pause(); }, changed: m => { $('#touch').hidden = !(isTouch() && mode === 'play'); hintKey && (hintOff = 0); show(); } }); bindPads($('#touch')); $('#skip').onclick = () => { if (mode === 'film') endFilm(); }; $('#btnPause').onclick = pause; addEventListener('resize', () => view.sizes()); document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') pause(); });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); }); mode = 'title'; $('#load').classList.add('off'); if (q.has('go')) begin(); else go('title'); requestAnimationFrame(frame);
}
boot().catch(e => { console.error(e); $('#load p').textContent = 'The yard would not load. Please refresh the page.'; });
