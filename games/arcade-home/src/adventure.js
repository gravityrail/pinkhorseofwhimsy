// Runs the ScummVM web build with friendly touch controls.
import { allGames } from './catalog.js';
import { ICON } from './icons.js';
import { shell, goHome } from './shell.js';
import { size, pieces } from './split.js';
const V = '/arcade/vendor/scummvm/', CACHE = 'phx-adventures-v1', g = allGames().find(x => x.scumm && x.id === new URLSearchParams(location.search).get('g')), $ = q => document.querySelector(q), realFetch = window.fetch.bind(window);
if (!Response.prototype.bytes) Response.prototype.bytes = async function () { return new Uint8Array(await this.arrayBuffer()); };
let ui, busy = 0; const seen = { got: 0, want: 0 };
/** Fetches a file piece by piece, keeping big ones in the browser so the car only downloads them once. */
async function pull(path) {
  busy++; clearTimeout(pull.t);
  try { return await grab(path); } finally {
    // The curtain lifts only once a game file has arrived and nothing else is on its way.
    busy--; if (path.includes('/games/') && !path.endsWith('index.json')) pull.game = true;
    if (!busy && pull.game) pull.t = setTimeout(() => window.phxShow && window.phxShow(), 900);
  }
}
async function grab(path) {
  const parts = pieces(path), total = size(path), store = total && window.caches ? await caches.open(CACHE).catch(() => null) : null, out = []; if (total) seen.want += total;
  for (const p of parts) { const u = V + p; let r = store && await store.match(u); if (!r) { r = await realFetch(u); if (!r.ok) return r; if (store) await store.put(u, r.clone()).catch(() => {}); } if (!total || !r.body) { out.push(new Uint8Array(await r.arrayBuffer())); continue; } const rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; out.push(value); seen.got += value.length; ui && ui.progress(.1 + .85 * seen.got / seen.want, `Fetching the game… ${Math.round(seen.got / 1048576)} of ${Math.round(seen.want / 1048576)} MB. Only the first time!`); } }
  return new Response(new Blob(out), { status: 200 });
}
// ScummVM asks for /data/…, so point that at our folder.
window.fetch = (u, o) => { const p = new URL(typeof u === 'string' ? u : u.url, location.href); return p.origin === location.origin && p.pathname.startsWith('/data') ? pull(p.pathname.slice(1).replace(/\/{2,}/g, '/')) : realFetch(u, o); };
const canvas = $('#canvas'), mouse = (type, x, y, button = 0, buttons = 0) => { const o = { clientX: x, clientY: y, screenX: x, screenY: y, button, buttons, bubbles: true, cancelable: true, view: window }; canvas.dispatchEvent(new MouseEvent(type, o)); };
const CODES = { Escape: 27, F5: 116, Period: 190, Space: 32 }, KEYS = { Escape: 'Escape', F5: 'F5', Period: '.', Space: ' ' };
function key(code) { const o = { code, key: KEYS[code], bubbles: true, cancelable: true }, send = t => { const e = new KeyboardEvent(t, o); Object.defineProperties(e, { keyCode: { get: () => CODES[code] }, which: { get: () => CODES[code] }, charCode: { get: () => 0 } }); window.dispatchEvent(e); }; send('keydown'); setTimeout(() => send('keyup'), 90); }
function touch() {
  // Touch moves the pointer straight to your finger. Tap to click, hold to use the other mouse button, drag to look for things.
  let look = false, t = null; const side = $('.side'), add = (icon, label, f) => { const b = document.createElement('button'); b.innerHTML = icon; b.append(label); b.setAttribute('aria-label', label); b.onclick = () => { f(b); canvas.focus(); }; side.append(b); return b; }, svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`; side.hidden = false; const fit = () => document.body.classList.toggle('withside', innerWidth > innerHeight && innerWidth / innerHeight < 1.55); fit(); addEventListener('resize', fit); setTimeout(() => dispatchEvent(new Event('resize')), 50);
  const lookB = add(svg('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>'), g.id === 'sky' ? 'Use' : 'Other', b => { look = !look; b.classList.toggle('on', look); }); add(svg('<path d="m5 5 8 7-8 7zM18 5v14"/>'), 'Skip', () => key('Escape')); add(svg('<path d="M4 6h16M4 12h16M4 18h16"/>'), 'Menu', () => key('F5'));
  const click = (x, y, b) => { mouse('mousemove', x, y); setTimeout(() => { mouse('mousedown', x, y, b, b ? 2 : 1); setTimeout(() => mouse('mouseup', x, y, b, 0), 70); }, 50); }, block = e => { e.preventDefault(); e.stopImmediatePropagation(); }; const stage = $('#stage');
  stage.addEventListener('touchstart', e => { block(e); if (t) return; const f = e.changedTouches[0]; t = { id: f.identifier, x: f.clientX, y: f.clientY, x0: f.clientX, y0: f.clientY, far: 0, held: false }; mouse('mousemove', t.x, t.y); t.timer = setTimeout(() => { if (t && t.far < 14) { t.held = true; click(t.x, t.y, 2); navigator.vibrate && navigator.vibrate(20); } }, 520); }, { capture: true, passive: false });
  stage.addEventListener('touchmove', e => { block(e); for (const f of e.changedTouches) if (t && f.identifier === t.id) { t.x = f.clientX; t.y = f.clientY; t.far = Math.max(t.far, Math.hypot(t.x - t.x0, t.y - t.y0)); mouse('mousemove', t.x, t.y); } }, { capture: true, passive: false });
  const end = e => { block(e); for (const f of e.changedTouches) if (t && f.identifier === t.id) { clearTimeout(t.timer); if (!t.held && t.far < 14 && e.type === 'touchend') { click(t.x, t.y, look ? 2 : 0); if (look) { look = false; lookB.classList.remove('on'); } } t = null; } }; stage.addEventListener('touchend', end, { capture: true, passive: false }); stage.addEventListener('touchcancel', end, { capture: true, passive: false });
}
const HELP = { sky: 'Click to look, right-click to use or pick up. On a touchscreen: tap to look, hold to use.', queen: 'Pick a word, then pick a thing. Tap to walk.', lure: 'Tap to walk. Hold a finger on something to choose what to do.', soltys: 'Tap to walk and pick up. Hold for the other mouse button.' };
ui = shell(g, g ? HELP[g.id] : '', () => {
  ui.progress(.05, 'Opening the storybook…'); let ready = false; const args = ['--path=/data/games/' + g.folder, g.scumm.split(':')[1]]; history.replaceState(null, '', location.pathname + location.search + '#' + args.join(' '));
  const show = () => { if (ready) return; ready = true; ui.ready(); canvas.focus(); if (navigator.maxTouchPoints || matchMedia('(pointer:coarse)').matches) touch(); }; canvas.oncontextmenu = e => e.preventDefault(); canvas.addEventListener('webglcontextlost', () => ui.fail('The graphics stopped. Go back and try again.'));
  window.Module = { canvas, locateFile: f => V + f, print: t => console.log(t), printErr: t => console.warn(t), onExit: goHome, quit: goHome, setStatus() {}, onAbort: () => ui.fail('ScummVM stopped working. Go back and try again.') };
  window.phxShow = show; const s = document.createElement('script'); s.src = V + 'scummvm.js'; s.onerror = () => ui.fail('Couldn’t load ScummVM. Are you online?'); document.body.append(s);
});
