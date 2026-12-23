// Keyboard, controllers and the touch control panel, all turned into { x, y, hide, bite } for each player.
// The game follows whatever was used last: 'touch' shows the panel, 'keys' and 'pad' put it away and name the right buttons.
const first = () => new URLSearchParams(location.search).has('touch') || matchMedia('(pointer: coarse)').matches || /Tesla|QtCarBrowser/i.test(navigator.userAgent) ? 'touch' : 'keys';
export const device = { kind: first(), changed: () => {} };
const use = kind => { if (device.kind !== kind) { device.kind = kind; device.changed(kind); } };
addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.pointerType === 'pen') use('touch'); }, true);
const keys = new Set(), pressed = new Set();
const P1 = { left: ['KeyA'], right: ['KeyD'], up: ['KeyW'], down: ['KeyS'], hide: ['Space', 'KeyF'], bite: ['KeyG', 'KeyX'] };
const P2 = { left: ['ArrowLeft'], right: ['ArrowRight'], up: ['ArrowUp'], down: ['ArrowDown'], hide: ['KeyK', 'Numpad1'], bite: ['KeyL', 'Numpad2'] };
const GAME = new Set([...Object.values(P1), ...Object.values(P2)].flat().concat('Enter', 'Escape', 'KeyM', 'KeyP', 'KeyZ'));
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; use('keys'); if (GAME.has(e.code)) e.preventDefault(); if (!e.repeat) { keys.add(e.code); pressed.add(e.code); } });
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());

export const touch = [{ x: 0, y: 0 }, { x: 0, y: 0 }];
const pads = () => [...(navigator.getGamepads ? navigator.getGamepads() : [])].filter(Boolean);
export const padCount = () => pads().length;
// The same two buttons have different names on different controllers.
export function padNames() {
  const id = pads().map(p => p.id).join(' '); if (/054c|playstation|dualshock|dualsense/i.test(id)) return { hide: 'CROSS', bite: 'SQUARE', back: 'CIRCLE' };
  return /057e|nintendo|pro controller|joy-con/i.test(id) ? { hide: 'B', bite: 'Y', back: 'A' } : { hide: 'A', bite: 'X', back: 'B' };
}
const dead = v => Math.abs(v) < 0.3 ? 0 : v;
function readPad(p) {
  if (!p) return {}; const b = i => !!(p.buttons[i] && p.buttons[i].pressed);
  return { x: dead(p.axes[0] || 0) || (b(15) - b(14)), y: dead(p.axes[1] || 0) || (b(13) - b(12)), hide: b(0) || b(7) || b(5), bite: b(2) || b(1) || b(3), start: b(9), select: b(8) };
}
function read(map) { const h = k => map[k].some(c => keys.has(c)); return { x: h('right') - h('left'), y: h('down') - h('up'), hide: h('hide'), bite: h('bite') }; }
const mix = (...a) => a.reduce((o, i) => ({ x: o.x || i.x || 0, y: o.y || i.y || 0, hide: o.hide || !!i.hide, bite: o.bite || !!i.bite }), { x: 0, y: 0 });
export function inputs(two) {
  const p = pads();
  if (!two) return [mix(read(P1), read(P2), keys.has('KeyZ') ? { hide: true } : {}, touch[0], ...p.map(readPad))];
  // One controller joins a keyboard or touch player as player 2 only when there are two controllers or none.
  return [mix(read(P1), touch[0], readPad(p[0])), mix(read(P2), touch[1], readPad(p[1]))];
}
// Menu presses: returns the ones that have just happened.
let was = {};
export function menuPress(typing) { // typing: letters are letters, not directions
  const typed = typing ? [...pressed].filter(c => /^Key[A-Z]$/.test(c)).map(c => c[3]) : [], rub = pressed.has('Backspace'), any = pressed.size > 0; if (typing) for (const c of [...pressed]) if (/^Key/.test(c)) pressed.delete(c);
  const k = c => pressed.has(c), now = {};
  for (const p of pads().map(readPad)) { for (const a of ['hide', 'bite', 'start', 'select']) now[a] = now[a] || p[a]; now.l = now.l || p.x < -0.5; now.r = now.r || p.x > 0.5; now.u = now.u || p.y < -0.5; now.d = now.d || p.y > 0.5; }
  if (Object.values(now).some(Boolean)) use('pad');
  const n = a => now[a] && !was[a];
  const out = { left: k('ArrowLeft') || k('KeyA') || n('l'), right: k('ArrowRight') || k('KeyD') || n('r'), up: k('ArrowUp') || k('KeyW') || n('u'), down: k('ArrowDown') || k('KeyS') || n('d'),
    ok: k('Enter') || k('Space') || n('hide') || n('start'), back: k('Escape') || n('bite'), pause: k('Escape') || k('KeyP') || n('start'), mute: k('KeyM'), any: (any && !k('KeyM')) || n('hide') || n('bite') || n('start'), typed, rub };
  was = now; pressed.clear(); return out;
}

export function buildPanel(el, two) {
  el.innerHTML = ''; el.classList.toggle('two', !!two);
  for (let i = 0; i < (two ? 2 : 1); i++) {
    const deck = document.createElement('div'); deck.className = 'deck p' + (i + 1);
    deck.innerHTML = '<div class="stick"><div class="knob"></div></div><div class="btns"><div class="btn bite" data-k="bite">CHOMP</div><div class="btn hide" data-k="hide">HIDE</div></div>';
    el.append(deck);
    const s = deck.querySelector('.stick'), knob = deck.querySelector('.knob'), T = touch[i]; let id = null; Object.assign(T, { x: 0, y: 0, hide: false, bite: false });
    const mv = e => { const r = s.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } knob.style.transform = `translate(${x * 60}%,${y * 60}%)`; T.x = Math.abs(x) > 0.25 ? x : 0; T.y = Math.abs(y) > 0.25 ? y : 0; };
    const up = e => { if (e.pointerId !== id) return; id = null; T.x = T.y = 0; knob.style.transform = ''; };
    s.addEventListener('pointerdown', e => { e.preventDefault(); id = e.pointerId; s.setPointerCapture(id); mv(e); });
    s.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); });
    for (const n of ['pointerup', 'pointercancel']) s.addEventListener(n, up);
    for (const b of deck.querySelectorAll('.btn')) {
      const k = b.dataset.k, off = () => { T[k] = false; b.classList.remove('on'); };
      b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); T[k] = true; b.classList.add('on'); });
      for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, off);
    }
  }
}
export function lightPanel(el, W) { // light up what would do something right now
  for (const p of W.turtles) if (p.player !== null) {
    const d = el.children[p.player]; if (!d) continue;
    const s = (q, on, dim) => { const b = d.querySelector(q); b.classList.toggle('lit', !!on); b.classList.toggle('dim', !!dim); };
    s('.bite', p.can.bite && p.can.bite !== 'ankle', !p.can.bite);
  }
}
addEventListener('contextmenu', e => e.preventDefault());
