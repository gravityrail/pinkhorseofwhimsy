import './style.css';
import { createWorld, step, revive, carryOver, players, DT } from './sim/world.js';
import { STAGES, TURTLES } from './sim/stages.js';
import { makeBot } from './sim/bot.js';
import { inputs, menuPress, device, padCount, buildPanel, lightPanel } from './input.js';
import { loadFont, text, rect } from './draw/pix.js';
import { loadArt } from './draw/art.js';
import * as scene from './draw/scene.js';
import * as ui from './draw/screens.js';
import { opening } from './draw/intro.js';
import { controls } from './draw/help.js';
import { loadFilm, stopFilm } from './draw/film.js';
import * as snd from './audio/audio.js';
import { THEME } from './theme.js';

const q = new URLSearchParams(location.search), cv = document.getElementById('game'), panel = document.getElementById('panel'), g = cv.getContext('2d', { alpha: false });
const FINE = 2, V = scene.view; let K = 3, off = 0;
let mode = 'load', t = 0, W = null, bots = null, hits = [], acc = 0, paused = false, mi = 0, name = '', mine = -1, clock = 0;
const S = { two: false, easy: false, picks: [], who: 0, i: 0, stage: 0, carry: null };
try { S.easy = localStorage.getItem('tt-easy') === '1'; } catch (e) {}

// ---- size: whole pixels only, so the art stays crisp ----
// The panel is for fingers. With two playing and one controller, somebody is probably still touching the screen.
const panelWanted = () => device.kind === 'touch' || (fingers && device.kind === 'pad' && S.two && padCount() < 2); let fingers = device.kind === 'touch';
device.changed = kind => { if (kind === 'touch') fingers = true; if (mode !== 'load') fit(); };
function fit() {
  const w = innerWidth, h = innerHeight, showPanel = panelWanted() && mode === 'play' && !W.demo; panel.hidden = !showPanel;
  const ph = showPanel ? Math.round(Math.max(120, Math.min(260, h * 0.24))) : 0; panel.style.height = ph + 'px'; panel.style.setProperty('--ph', ph + 'px');
  const dpr = Math.min(window.devicePixelRatio || 1, 3), pw = w * dpr, phh = (h - ph) * dpr;
  K = Math.max(1, Math.min(Math.round(phh / 224), Math.floor(phh / 206), Math.floor(pw / 292) || 1)); const cw = Math.min(430, Math.floor(pw / K)), ch = Math.min(290, Math.floor(phh / K));
  // The game thinks in cw by ch, and is drawn at twice that so the sprites can be finer.
  if (cv.width !== cw * FINE || cv.height !== ch * FINE) { cv.width = cw * FINE; cv.height = ch * FINE; } g.setTransform(FINE, 0, 0, FINE, 0, 0); cv.classList.toggle('soft', K % FINE > 0);
  const sw = cw * K / dpr, sh = ch * K / dpr; cv.style.width = sw + 'px'; cv.style.height = sh + 'px'; cv.style.left = (w - sw) / 2 + 'px'; cv.style.top = (h - ph - sh) / 2 + 'px';
  scene.resize(cw, ch); if (W) W.viewW = cw; g.imageSmoothingEnabled = false;
}
addEventListener('resize', fit);
// Nobody needs a mouse pointer on top of the turtles: it comes back when the mouse moves.
let still = 0; const pointer = on => { document.body.classList.toggle('nopointer', !on); }; addEventListener('mousemove', () => { still = 0; pointer(true); });
addEventListener('gamepaddisconnected', () => { if (mode === 'play' && W && !W.demo && !frozen) paused = true; });

// ---- high scores ----
const DEFAULTS = [['TOR', 50000, 'STEADY'], ['LIN', 40000, 'LUNCH'], ['GAR', 30000, 'NAPPED'], ['KEI', 20000, 'LOST'], ['SUE', 15000, 'BIT YOU'], ['COL', 10000, 'ALSO HERE'], ['SNL', 5000, 'A SNAIL'], ['HAR', 10, 'FELL ASLEEP']].map(([n, s, w]) => ({ n, s, w }));
let table = DEFAULTS; try { table = JSON.parse(localStorage.getItem('tt-scores')) || DEFAULTS; } catch (e) {}

function to(m) { if (mode === 'opening') stopFilm(); mode = m; t = 0; mi = 0; hits = []; fit(); }
function attract() { W = null; to('opening'); clock = 0; snd.stop(); snd.play('theme'); }
function menu() { W = null; snd.stop(); snd.play('map'); to('menu'); }
function mapScreen() { snd.play('map'); to('map'); W = null; }
function start(stage, demo) {
  scene.reset(); S.stage = stage; W = createWorld({ stage, turtles: demo ? ['gary'] : S.picks, viewW: V.W, easy: S.easy && !demo, seed: demo ? 3 : (Math.random() * 1e6 | 0) + 1, carry: S.carry });
  W.demo = !!demo; bots = demo ? [makeBot({ react: 0.4 })] : q.has('bot') ? S.picks.map((_, i) => makeBot({ player: i })) : null; paused = false; acc = 0; boss = false;
  if (!demo) { buildPanel(panel, S.two); for (const [l, k] of [['II', 'pause'], ['♪', 'mute']]) { const b = document.createElement('div'); b.className = 'mini ' + k; b.textContent = l; b.addEventListener('pointerdown', e => { e.preventDefault(); if (k === 'pause') paused = !paused; else snd.toggleMute(); }); panel.append(b); } snd.play(STAGES[stage].music); }
  to('play');
}
let boss = false, frozen = false;
function finish() { if (W.score > table[table.length - 1].s || table.length < 8) { name = ''; const score = W.score; to('initials'); S.score = score; } else menu(); }
function saveName() { const e = { n: (name || 'GAR').padEnd(3, ' '), s: S.score, w: S.stage >= STAGES.length - 1 ? 'DID IT' : 'STAGE ' + (S.stage + 1) }; table = [...table, e].sort((a, b) => b.s - a.s).slice(0, 8); mine = table.indexOf(e); try { localStorage.setItem('tt-scores', JSON.stringify(table)); } catch (x) {} snd.fx('friend'); to('scores'); }

// ---- presses ----
function choose(i) {
  snd.fx('pick');
  if (paused) { if (i === 0) paused = false; if (i === 1) snd.toggleMute(); if (i === 2) menu(), paused = false; if (i === 3) location.href = '/arcade/'; return; }
  if (mode === 'menu') { if (i < 2) { S.two = i === 1; S.picks = []; S.who = 0; S.i = 0; S.carry = null; to('select'); } else if (i === 3) attract(); else if (i === 2) { S.easy = !S.easy; try { localStorage.setItem('tt-easy', S.easy ? '1' : '0'); } catch (e) {} } else { mine = -1; to('scores'); } }
  else if (mode === 'select') { const id = TURTLES[i].id; if (S.picks.includes(id)) return snd.fx('clack'); S.picks.push(id); snd.fx('friend'); if (S.two && S.picks.length < 2) { S.who = 1; S.i = (i + 1) % 4; } else { S.stage = +(q.get('stage') || 1) - 1; mapScreen(); } }
  else if (mode === 'over') { if (i === 0) { revive(W); scene.react(W); boss ? bossTune() : snd.play(STAGES[S.stage].music); to('play'); } else finish(); }
  else if (mode === 'initials') { const l = ui.letter(i); if (l === 'OK') saveName(); else { if (name.length < 3) name += l; else name = name.slice(0, 2) + l; if (name.length === 3) S.i = 29; } }
}
const cols = () => mode === 'select' ? 4 : mode === 'initials' ? 10 : 1;
function press(m) {
  if (m.mute) snd.toggleMute(); if (m.any && mode !== 'load') snd.unlock();
  if (mode === 'initials' && (m.typed.length || m.rub)) { for (const l of m.typed) { S.i = l.charCodeAt(0) - 65; choose(S.i); } if (m.rub) name = name.slice(0, -1); return; }
  if (mode === 'play' && !paused) { if (W.demo) { if (m.any) { snd.fx('coin'); menu(); } } else if (m.pause) paused = true; return; }
  const sel = mode === 'select' || mode === 'initials' ? S : null, get = () => sel ? S.i : mi, put = v => { if (sel) S.i = v; else mi = v; snd.fx('pick'); }, n = hits.length || 1, c = cols();
  if (hits.length) { const d = (m.right ? 1 : 0) - (m.left ? 1 : 0), e = (m.down ? 1 : 0) - (m.up ? 1 : 0); const mv = c === 1 ? d + e : d + e * c; if (mv) put(((get() + mv) % n + n) % n); if (paused && m.pause && !m.ok && !m.back) { paused = false; return; } if (m.ok) return choose(get()); if (m.back) { if (paused) paused = false; else if (mode === 'initials') name = name.slice(0, -1); else if (mode === 'select') menu(); } }
  else if (m.any) advance();
}
function advance() { // screens with nothing to choose
  if (mode === 'coin') { snd.unlock(); snd.fx('coin'); setTimeout(attract, 700); to('coined'); }
  else if (mode === 'opening' || mode === 'attractscores') { snd.fx('coin'); menu(); }
  else if (mode === 'scores') menu();
  else if (mode === 'map' && t > 0.4) start(S.stage);
  else if (mode === 'ending' && t > 3) finish();
  else if (mode === 'tally' && t > 0.8) next();
}
function next() { S.carry = carryOver(W); S.score = W.score; if (S.stage + 1 >= STAGES.length) { clock = 0; snd.play('theme', 120.5); to('ending'); } else { S.stage++; mapScreen(); } }
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); snd.unlock(); const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * V.W, y = (e.clientY - r.top) / r.height * V.H;
  if (mode === 'play' && !paused && !W.demo) { if (y < 26) paused = true; return; } if (mode === 'play' && W.demo) { snd.fx('coin'); return menu(); }
  if (hits.length) { const i = hits.findIndex(h => x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h); if (i >= 0) { if (mode === 'select' || mode === 'initials') S.i = i; else mi = i; choose(i); } } else advance();
});
addEventListener('keydown', () => { if (mode !== 'load') snd.unlock(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && !frozen && mode === 'play' && !W.demo) paused = true; });

// ---- the loop ----
let held = false, last = 0, fps = 60, slow = 0;
function frame(now) {
  requestAnimationFrame(frame); if (held) return; const dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now; fps += (1 / dt - fps) * 0.05; t += dt; clock += dt; if ((still += dt) > 2.5) pointer(false); press(menuPress(mode === 'initials'));
  const st = snd.songTime(), songT = Math.min(st === null ? clock : st, THEME.length - 0.01); hits = [];
  switch (mode) {
    case 'coin': case 'coined': ui.coin(g, t); break;
    case 'opening': opening(g, songT, { start: 'INSERT COIN', skip: prompt() + ' TO SKIP' }); if (songT >= THEME.length - 0.1) { snd.stop(); mine = -1; to('attractscores'); } break;
    case 'attractscores': ui.scores(g, t, table, -1); if (t > 9) { S.carry = null; start(clock % 3 < 1 ? 2 : clock % 3 < 2 ? 1 : 0, true); } break;
    case 'menu': hits = ui.menu(g, t, { i: mi, easy: S.easy }); if (t > 45) attract(); break;
    case 'select': hits = ui.select(g, t, S); break;
    case 'map': ui.map(g, t, S.stage, S.picks); if (t > 4.5) start(S.stage); break;
    case 'scores': ui.scores(g, t, table, mine); if (t > 14) attract(); break;
    case 'initials': hits = ui.initials(g, t, { ...S, name }); break;
    case 'ending': ui.ending(g, t, S.picks.concat(['gary', 'linda', 'keith', 'susan'].filter(l => !S.picks.includes(l))), songT); if (t > 58) finish(); break;
    case 'play': case 'over': case 'tally': play(dt); break;
  }
  if (q.has('fps')) text(g, Math.round(fps) + ' FPS ' + cv.width + 'X' + cv.height, 4, V.H - 10, '#fff');
}
const prompt = () => device.kind === 'touch' ? 'TAP' : device.kind === 'pad' ? 'ANY BUTTON' : 'ANY KEY';
function play(dt) {
  if (mode === 'play' && !paused && !frozen) {
    acc = Math.min(acc + dt, 0.1); while (acc >= DT) { acc -= DT; step(W, bots ? bots.map(b => b(W)) : inputs(S.two)); scene.react(W); music(); if (W.state !== 'play' && mode === 'play') settle(); if (mode !== 'play') break; }
    if (!panel.hidden) lightPanel(panel, W);
  }
  scene.draw(g, W, paused ? 0 : dt);
  if (W.demo && mode === 'play') { if (Math.floor(t * 2) % 3) text(g, 'DEMO - ' + prompt() + ' TO START', V.W / 2, V.H - 34, ['#fff', '#ffd23f'], { align: 0.5 }); if (t > 40) attract(); }
  if (paused) hits = ui.pause(g, mi, snd.isMuted(), S.two); else if (mode === 'play' && !W.demo && S.stage === 0 && W.t < 10 && device.kind !== 'touch') { const n = S.two ? 36 : 20; g.globalAlpha = Math.min(1, (10 - W.t) * 2); rect(g, 'rgba(10,4,22,.6)', 0, 42, V.W, n); controls(g, S.two, 42 + n - 3); g.globalAlpha = 1; }
  if (mode === 'over') hits = ui.over(g, t, mi);
  if (mode === 'tally') { ui.tally(g, t, W); if (t > 9) next(); }
}
function music() { for (const e of W.events) { if (e.type === 'wave' && e.boss && !W.demo) { boss = true; bossTune(); } if (e.type === 'clear') { snd.stop(); snd.play('clear'); } } }
const bossTune = () => S.stage === STAGES.length - 1 ? snd.play('theme', 81, 150.8) : snd.play('boss'); // the last boss gets the real thing
function settle() {
  if (W.state === 'over') { if (W.demo) return attract(); snd.stop(); snd.play('over'); to('over'); }
  else if (W.state === 'clear' && W.stateT > 5) { if (W.demo) return attract(); to('tally'); }
}

(async () => {
  snd.preload(); fit(); rect(g, '#07040f', 0, 0, V.W, V.H); await loadFont(); await loadArt(k => { rect(g, '#07040f', 0, 0, V.W, V.H); text(g, 'LOADING SLOWLY ' + Math.round(k * 100) + '%', V.W / 2, V.H / 2, '#46d95b', { align: 0.5 }); });
  if (q.has('stage') || q.has('bot')) { S.two = q.has('two'); S.picks = S.two ? ['gary', 'linda'] : [q.get('turtle') || 'gary']; const s = +(q.get('stage') || 1) - 1; if (s) S.carry = { score: 0, best: 0, friends: [{ name: 'COLIN' }] }; start(s); }
  else to(q.get('screen') || 'coin');
  requestAnimationFrame(frame); loadFilm();
})();
if (import.meta.env.DEV || q.has('debug')) window.TT = { snd, draw: () => scene.draw(g, W, 0.016), panel,  opening: t => opening(g, t, { start: 'INSERT COIN' }), cv, hold: v => { held = v; }, bot: makeBot, start: (st, two) => { S.two = !!two; S.picks = two ? ['gary', 'linda'] : ['gary']; S.carry = st ? { score: 0, best: 0, friends: [{ name: 'COLIN' }] } : null; start(st); }, freeze: v => { frozen = v; paused = false; }, ff: (until, max = 9000) => { const b = players(W).map((_, i) => makeBot({ player: i })); for (let i = 0; i < max && W.state === 'play' && !until(W); i++) { step(W, b.map(f => f(W))); scene.react(W); } return W.t; }, get W() { return W; }, get mode() { return mode; }, to, attract, set clock(v) { clock = v; }, S, step: (n, fn) => { for (let i = 0; i < n; i++) { step(W, fn ? [fn(W)] : [{}]); scene.react(W); } } };
{ const s = document.createElement('script'); s.src = '/arcade/exit.js'; s.defer = true; document.body.appendChild(s); } // hold Select + Start to return to the arcade
