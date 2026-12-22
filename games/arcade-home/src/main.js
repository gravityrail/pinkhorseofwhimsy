import '@fontsource/shrikhand/latin-400.css';
import '@fontsource-variable/fredoka/index.css';
import './style.css';
import { SHELVES, SYSTEMS, LOCKED, playUrl, artUrl, allGames } from './catalog.js';
import { ICON } from './icons.js';
import { sfx, sound, wake, toggle, hush, unhush } from './audio.js';
import { listen, rumble, steer } from './input.js';
import * as library from './library.js';
import { artData } from './art.js';
import { opened, relock, unlock, waiting } from './vault.js';
const $ = q => document.querySelector(q), KEY = 'phx-spot', mod = (a, n) => ((a % n) + n) % n, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const shelves = SHELVES.map(s => ({ ...s, base: s.games })), secret = { id: 'secret', name: 'Secret', icon: 'lock', sky: ['#14082b', '#5b2bb0'], games: [LOCKED] }; shelves.push(secret);
let shelf = 0, pos = 0, vel = 0, goal = 0, last = 0, drag = null, scene = null, busy = false, layer = null, idle = 0, device = '', shownItem = null; const spots = {};
const games = () => shelves[shelf].games, item = () => games()[mod(Math.round(goal), games().length)];

// ---- moving around ----
function show(dir = 1) {
  const g = item(); if (g === shownItem) return; shownItem = g; document.documentElement.style.setProperty('--c', g.color); document.documentElement.style.setProperty('--c2', g.color2); scene && scene.select(g);
  const card = $('#card'); card.style.setProperty('--dir', dir); card.classList.add('out'); clearTimeout(show.t); show.t = setTimeout(() => { $('#title').textContent = g.title; $('#blurb').textContent = g.blurb; $('#playword').textContent = g.action === 'unlock' ? 'Unlock' : g.action === 'add' ? 'Add' : g.action === 'party' ? 'Party!' : 'Play'; card.style.setProperty('--dir', -dir); card.style.transition = 'none'; void card.offsetWidth; card.style.transition = ''; card.classList.remove('out'); }, 110);
}
function move(d) { if (busy) return; goal = Math.round(goal) + d; const b = $(d < 0 ? '#left' : '#right'); b.classList.add('hit'); clearTimeout(b.t); b.t = setTimeout(() => b.classList.remove('hit'), 130); show(d); }
function setShelf(i, { instant = false, at } = {}) {
  i = mod(i, shelves.length); if (busy || i === shelf && !instant) return; const dir = mod(i - shelf, shelves.length) <= shelves.length / 2 ? 1 : -1; spots[shelves[shelf].id] = mod(Math.round(goal), games().length); shelf = i; const to = Math.min(at ?? spots[shelves[i].id] ?? 0, games().length - 1);
  if (scene) { scene.onswap = () => { pos = goal = last = to; vel = 0; }; scene.setItems(games(), { sky: shelves[i].sky, dir, instant }); } pos = goal = last = to; vel = 0; if (!instant) { sfx.shelf(dir > 0); rumble(60, .3); }
  tabs(); shownItem = null; show(dir);
}
function tabs() { const nav = $('#shelves'); nav.replaceChildren(...shelves.map((s, i) => { const b = make('button', { innerHTML: ICON[s.icon] + '<span></span>', onclick: () => setShelf(i) }); b.lastChild.textContent = s.name; b.setAttribute('aria-current', i === shelf); return b; })); }
function remember() { try { sessionStorage.setItem(KEY, JSON.stringify({ shelf: shelves[shelf].id, id: item().id })); } catch (e) {} }

// ---- starting a game ----
function play(g = item()) {
  if (busy || layer) return; if (g.action === 'unlock') return pinPad(); if (g.action === 'add') return addSheet(); if (g.action === 'party') return party();
  const url = playUrl(g); if (!url) return; busy = true; remember(); wake(); sfx.play(); hush(); rumble(180, .8); const p = $('#play'); p.classList.add('hit'); setTimeout(() => p.classList.remove('hit'), 200); document.body.classList.add('busy');
  const go = () => { location.href = url; }; if (!scene) return go(); pos = goal; vel = 0; const ir = $('#iris'); ir.className = 'on'; ir.style.setProperty('--c', g.color); void ir.offsetWidth; setTimeout(() => ir.classList.add('shut'), calm ? 60 : 520); scene.launch(() => {}); setTimeout(go, calm ? 480 : 1000);
}
function back2arcade(first) { busy = false; document.body.classList.remove('busy'); const ir = $('#iris'); if (!first) { ir.className = 'on shut'; void ir.offsetWidth; ir.className = 'on shut open'; } setTimeout(() => { ir.className = ''; }, 650); if (scene) { scene.dive = null; if (!first) scene.arrive(); } unhush(); }
addEventListener('pageshow', e => { if (e.persisted) back2arcade(false); });
function party() { if (!scene) return; scene.partying = !scene.partying; sfx.unlock(); scene.bump(1); $('#blurb').textContent = scene.partying ? 'Woohoo! Press again to calm down.' : item().blurb; }

// ---- layers ----
function close() { if (!layer) return; layer.el.remove(); const l = layer; layer = null; l.done && l.done(); sfx.close(); }
function sheet(el, opts = {}) { if (layer) { layer.el.remove(); layer.done && layer.done(); } const s = make('div', { className: 'sheet' }); s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); const x = make('button', { className: 'round x', innerHTML: ICON.close, onclick: close }); x.setAttribute('aria-label', 'Close'); s.append(el, x); if (opts.fixed) x.hidden = true; $('#layer').append(s); layer = { el: s, ...opts }; s.addEventListener('click', e => { if (e.target === s && !opts.fixed) close(); }); const f = opts.focus && s.querySelector(opts.focus); (f || s.querySelector('button')).focus({ preventScroll: true }); sfx.tap(); return s; }
function allSheet() {
  const box = make('div'); box.append(make('h2', { textContent: 'All games' })); let n = 0;
  shelves.forEach((s, i) => { box.append(make('h3', { textContent: s.name })); const grid = make('div', { className: 'grid' }); s.games.forEach((g, at) => { const im = make('i'), t = make('button', { className: 'tile', onclick: () => { if (!scene) { close(); shelf = i; goal = pos = at; return play(g); } close(); if (shelf !== i) setShelf(i, { at }); else { goal = at + Math.round((goal - at) / s.games.length) * s.games.length; show(1); } setTimeout(() => play(g), g.action ? 60 : shelf === i ? 620 : 900); } }, im, make('b', { textContent: g.title })); im.style.setProperty('--k', g.color); const u = !g.action && artUrl(g); im.style.backgroundImage = `url("${u || artData(g)}")`; t.style.animationDelay = Math.min(n++, 14) * 22 + 'ms'; const cell = make('div', { className: 'cell' }, t); if (g.mine) { const d = make('button', { className: 'del', innerHTML: ICON.close, onclick: async () => { if (!d.sure) { d.sure = 1; d.style.background = 'var(--pink)'; d.setAttribute('aria-label', 'Tap again to remove ' + g.title); setTimeout(() => { d.sure = 0; d.style.background = ''; }, 2500); return; } await library.remove(g.id); await loadMine(); allSheet(); } }); d.setAttribute('aria-label', 'Remove ' + g.title); cell.append(d); } grid.append(cell); }); box.append(grid); });
  const foot = make('div', { className: 'row' }, make('button', { className: 'pill soft', textContent: 'Credits & licences', onclick: credits }), make('a', { className: 'pill soft', textContent: 'About this site', href: '/' })); if (secret.games[0] !== LOCKED) foot.append(make('button', { className: 'pill soft', textContent: 'Lock secret games', onclick: () => { relock(); setSecret(null); close(); } })); foot.style.marginTop = '34px'; box.append(foot); sheet(box, { focus: '.tile', fixed: !scene });
}
function credits() {
  const box = make('div', { className: 'box wide credits' }); box.append(make('h2', { textContent: 'Credits' }), make('p', { textContent: 'The retro games and adventures here are shared with their makers’ permission. Thank you!' })); const line = (name, by, lic, url) => box.append(make('div', {}, make('a', { href: url, target: '_blank', rel: 'noopener', textContent: name }), ` ${by ? 'by ' + by : ''} · ${lic}`));
  allGames().filter(g => g.source).forEach(g => line(g.title, g.by, g.licence, g.source)); line('EmulatorJS', 'the EmulatorJS team', 'GPL-3.0', 'https://github.com/EmulatorJS/EmulatorJS'); line('ScummVM 2026.4.0', 'the ScummVM team', 'GPL-3.0', 'https://github.com/scummvm/scummvm/tree/v2026.4.0'); line('Licence texts for the freeware adventures', '', 'see each game’s folder', 'https://github.com/gravityrail/pinkhorseofwhimsy/tree/trunk/site/static/arcade/vendor'); sheet(box);
}
function pinPad() {
  let code = '', timer; const dots = make('div', { className: 'dots' }, ...[0, 1, 2, 3].map(() => make('span'))), msg = make('p', { className: 'msg', textContent: 'Enter the four-digit PIN' }), pad = make('div', { className: 'pad live' }), box = make('div', { className: 'box' }, make('h2', { textContent: 'Secret games' }), msg, dots, pad); msg.setAttribute('role', 'status');
  const paint = () => [...dots.children].forEach((d, i) => d.classList.toggle('full', i < code.length)), wait = () => { clearInterval(timer); const f = () => { const w = waiting(); pad.classList.toggle('live', !w); if (w) msg.textContent = `Too many tries. Wait ${w > 90 ? Math.ceil(w / 60) + ' minutes' : w + ' seconds'}.`; else { clearInterval(timer); msg.textContent = 'Try again'; } }; f(); timer = setInterval(f, 500); };
  const press = async n => { if (!pad.classList.contains('live') || box.checking) return; const b = pad.querySelector(`[data-n="${n}"]`); if (b) { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 120); } if (n === 'x') { code = code.slice(0, -1); sfx.close(); return paint(); } if (code.length > 3) return; code += n; sfx.digit(+n); rumble(20, .2); paint(); if (code.length < 4) return;
    box.checking = true; msg.textContent = 'Checking…'; await new Promise(r => setTimeout(r, 60)); let r; try { r = await unlock(code); } catch (e) { r = { error: true }; } box.checking = false; code = '';
    if (r.games) { clearInterval(timer); sfx.unlock(); rumble(300, .9); setSecret(r.games); close(); if (scene) { scene.setItems(games(), { sky: secret.sky, dir: 1 }); scene.onswap = () => { pos = goal = last = 0; }; } shownItem = null; show(1); setTimeout(() => scene && scene.fireworks(), 700); return; }
    paint(); if (r.error) { msg.textContent = 'Couldn’t check. Are you online?'; return; } box.classList.add('wrong'); setTimeout(() => box.classList.remove('wrong'), 500); sfx.wrong(); rumble(200, .7); if (r.wait) wait(); else msg.textContent = r.left === 1 ? 'Nope! One more try before a break.' : 'Nope! Try again.'; };
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'x']) { if (n === '') { pad.append(make('i')); continue; } const b = make('button', { onclick: () => press(n) }); if (n === 'x') { b.innerHTML = ICON.del; b.setAttribute('aria-label', 'Delete'); } else b.textContent = n; b.dataset.n = n; pad.append(b); }
  sheet(box, { digit: press, erase: () => (code ? (press('x'), true) : false), done: () => clearInterval(timer), focus: '[data-n="5"]' }); if (waiting()) wait();
}
function setSecret(list) { secret.games = list && list.length ? list : [LOCKED]; secret.icon = list ? 'open' : 'lock'; if (!list && scene) scene.partying = false; if (shelves[shelf] === secret && !list) { pos = goal = last = 0; if (scene) scene.setItems(games(), { sky: secret.sky }); shownItem = null; show(); } tabs(); }
async function loadMine() { const mine = (await library.list()).map(library.card), r = shelves.find(s => s.id === 'retro'); r.games = [...r.base.slice(0, -1), ...mine, r.base[r.base.length - 1]]; if (shelves[shelf] === r && scene) { goal = pos = last = Math.min(mod(Math.round(goal), r.games.length), r.games.length - 1); scene.setItems(r.games, { instant: true }); shownItem = null; show(); } return mine; }
function addSheet() {
  const msg = make('p', { className: 'msg' }); msg.setAttribute('role', 'status'); const sys = make('select', {}, make('option', { value: '', textContent: 'Work out the machine for me' }), ...Object.entries(SYSTEMS).map(([k, s]) => make('option', { value: k, textContent: s.name }))); sys.setAttribute('aria-label', 'Machine');
  const file = make('input', { type: 'file', multiple: true, hidden: true }), link = make('input', { type: 'url', placeholder: 'https://…' }); link.setAttribute('aria-label', 'Link to a game or list');
  const work = async f => { msg.textContent = 'Adding…'; try { const n = await f(); await loadMine(); sfx.unlock(); msg.textContent = n === 1 ? 'Added! It’s on the Retro shelf.' : `Added ${n} games to the Retro shelf.`; } catch (e) { sfx.wrong(); msg.textContent = e.message || 'That didn’t work.'; } }; file.onchange = () => { const a = [...file.files]; file.value = ''; if (a.length) work(async () => { let n = 0; for (const f of a) n += await library.addFile(f, sys.value); return n; }); };
  sheet(make('div', { className: 'box wide' }, make('h2', { textContent: 'Add your own' }), make('p', { textContent: 'Games you add stay in this browser. Nothing is uploaded.' }), make('div', { className: 'row' }, sys, make('button', { className: 'pill', textContent: 'Choose files', onclick: () => file.click() }), file), make('p', { className: 'note', textContent: 'No file picker, like in the car? Paste a link to a game, or to a list of games (.json).' }), make('div', { className: 'row' }, link, make('button', { className: 'pill soft', textContent: 'Add link', onclick: () => work(() => library.addLink(link.value, sys.value)) })), msg), { focus: '.pill' });
}

// ---- input ----
const HINT = { pad: [['A', 'Play'], ['LB RB', 'Shelf'], ['Y', 'All games'], ['X', 'Sound']], keys: [['Enter', 'Play'], ['↑ ↓', 'Shelf'], ['G', 'All games'], ['M', 'Sound']] };
function setDevice(d) { idle = 0; if (d !== 'pad') wake(); else try { wake(); } catch (e) {} if (d === device) return; device = d; document.body.classList.toggle('keys', d === 'pad' || d === 'keys'); $('#hints').innerHTML = (HINT[d] || []).map(([k, t]) => `<b>${k}</b>${t}`).join(''); }
const tick = listen((a, again, n) => {
  if (busy) return; if (a === 'sound' && !again) return flip(); if (a === 'digit') { layer && layer.digit && !again && layer.digit(n); return; }
  if (layer) { if (a === 'back') { if (layer.erase && layer.erase()) return; if (!layer.fixed) close(); } else if (a === 'ok') { const f = document.activeElement; if (f && layer.el.contains(f)) f.click(); } else if (/left|right|up|down/.test(a)) { if (steer(layer.el, a)) sfx.move(); } else if (a === 'all' && !again && !layer.fixed) close(); return; }
  if (a === 'left' || a === 'right') move(a === 'left' ? -1 : 1); else if (again) return; else if (a === 'up' || a === 'prev') setShelf(shelf - 1); else if (a === 'down' || a === 'next') setShelf(shelf + 1); else if (a === 'ok') { const f = document.activeElement; if (f && f.matches('#shelves button, .tools button') && device === 'keys') f.click(); else play(); } else if (a === 'all') allSheet();
}, setDevice);
function flip() { const on = toggle(); $('#sound').innerHTML = on ? ICON.on : ICON.off; $('#sound').setAttribute('aria-pressed', on); if (on) sfx.tap(); }
$('#left').innerHTML = ICON.left; $('#right').innerHTML = ICON.right; $('#all').innerHTML = ICON.grid; $('#sound').innerHTML = sound.on ? ICON.on : ICON.off;
$('#left').onclick = () => move(-1); $('#right').onclick = () => move(1); $('#all').onclick = allSheet; $('#sound').onclick = flip; $('#play').onclick = () => play(); ['#left', '#right', '#play', '#all', '#sound'].forEach(q => $(q).addEventListener('pointerup', e => setTimeout(() => e.target.closest('button').blur(), 0)));
const stage = $('#stage'), perSlot = () => Math.max(150, Math.min(innerWidth * .24, 330));
stage.addEventListener('pointerdown', e => { if (busy || drag) return; try { stage.setPointerCapture(e.pointerId); } catch (_) {} drag = { id: e.pointerId, x: e.clientX, y: e.clientY, p: pos, far: 0, hist: [[e.timeStamp, e.clientX]] }; stage.classList.add('drag'); });
stage.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; drag.far = Math.max(drag.far, Math.hypot(dx, e.clientY - drag.y)); if (drag.far > 9) { pos = drag.p - dx / perSlot(); } drag.hist.push([e.timeStamp, e.clientX]); while (drag.hist.length > 2 && e.timeStamp - drag.hist[0][0] > 90) drag.hist.shift(); });
const drop = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; stage.classList.remove('drag'); if (e.type === 'pointercancel') { goal = Math.round(pos); return show(1); }
  if (d.far <= 9) { const s = scene && scene.pick(e.clientX, e.clientY); if (!s) return; const off = Math.round(s.index - pos); if (!off) play(); else { goal = Math.round(pos) + off; show(off); } return; }
  const h = d.hist, dt = e.timeStamp - h[0][0], v = dt > 8 && dt < 180 ? -(h[h.length - 1][1] - h[0][1]) / dt * 1000 / perSlot() : 0; vel = Math.max(-26, Math.min(26, v)); let to = Math.round(pos + vel * .3); if (to === Math.round(d.p) && Math.abs(pos - d.p) > .18) to += Math.sign(pos - d.p); goal = to; show(Math.sign(goal - d.p) || 1); };
stage.addEventListener('pointerup', drop); stage.addEventListener('pointercancel', drop); let wheel = 0; stage.addEventListener('wheel', e => { e.preventDefault(); const now = performance.now(), d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (now - wheel > 170 && Math.abs(d) > 8) { wheel = now; move(Math.sign(d)); } }, { passive: false }); addEventListener('contextmenu', e => { if (!/INPUT/.test(e.target.tagName)) e.preventDefault(); });

// ---- every frame ----
let prev = 0; function frame(now) {
  requestAnimationFrame(frame); const real = (now - prev) / 1000, dt = Math.min(.05, real); prev = now; tick(now); idle += dt;
  if (!drag) { const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n; for (let i = 0; i < n; i++) { const d = goal - pos, k = calm ? 160 : 95; vel += (d * k - vel * (calm ? 25 : 15.5)) * h; vel = Math.max(-30, Math.min(30, vel)); pos += vel * h; } if (Math.abs(goal - pos) < .0005 && Math.abs(vel) < .01) { pos = goal; vel = 0; } } else { vel += ((pos - (drag.was ?? pos)) / Math.max(dt, .004) - vel) * .35; drag.was = pos; goal = Math.round(pos); if (goal !== last) show(Math.sign(goal - last)); }
  const r = Math.round(pos); if (r !== last) { if (!scene || !scene.wave) { sfx.tick(mod(r, games().length)); rumble(18, .16); scene && scene.bump(.55); } last = r; }
  if (!document.hidden && idle > 24 && !layer && !busy && !calm) { idle = 19; goal = Math.round(goal) + 1; show(1); }
  scene && !(layer && document.hidden) && scene.update(dt, pos, vel);
}
async function start() {
  await Promise.race([Promise.all([document.fonts.load('40px Shrikhand'), document.fonts.load('500 18px "Fredoka Variable"')]), new Promise(r => setTimeout(r, 2500))]).catch(() => {});
  setSecret(opened()); let spot = null; try { spot = JSON.parse(sessionStorage.getItem(KEY)); sessionStorage.removeItem(KEY); } catch (e) {} const mine = loadMine(); if (spot && spot.shelf === 'retro') await mine;
  let i = spot ? shelves.findIndex(s => s.id === spot.shelf) : 0; if (i < 0) i = 0; const at = spot ? Math.max(0, shelves[i].games.findIndex(g => g.id === spot.id)) : 0;
  try { const { Scene } = await import('./scene.js'); scene = new Scene(stage, { calm }); addEventListener('resize', () => scene && scene.resize()); stage.addEventListener('webglcontextlost', e => { e.preventDefault(); flat(); }); } catch (e) { console.warn('3D is not available, using the plain menu.', e); flat(); }
  setShelf(i, { instant: true, at }); if (spot) back2arcade(false); else if (scene) { scene.swap(); scene.wave = { t: 0, up: true }; scene.slots.forEach(s => { s.pop = 0; }); scene.spinKick = calm ? 0 : 3; } if (/[?&]fps/.test(location.search)) { const f = make('p'); f.style.cssText = 'position:fixed;left:12px;bottom:8px;margin:0;z-index:60'; document.body.append(f); setInterval(() => { if (scene) f.textContent = `${Math.round(scene.fps || 0)} fps · x${scene.ratio.toFixed(2)} · ${scene.r.info.render.calls} calls`; }, 1000); } requestAnimationFrame(t => { prev = t; frame(t); });
}
function flat() { scene = null; document.body.classList.add('flat'); allSheet(); }
if (import.meta.env.DEV) window.phx = { get scene() { return scene; }, get pos() { return pos; }, get goal() { return goal; }, get shelf() { return shelves[shelf].id; }, get item() { return item(); }, get layer() { return layer; } };
start();
