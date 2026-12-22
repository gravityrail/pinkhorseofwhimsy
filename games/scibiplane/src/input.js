// Keyboard, touch and gamepad merged into one state per player. x is right, y is climb.
const blank = () => ({ x: 0, y: 0, fire: false, boost: false }); export const inputs = [blank(), blank()];
const keys = new Set(), held = [new Set(), new Set()], stick = [[0, 0], [0, 0]], was = [{}, {}], letGo = []; let H = {}, duo = false, touch = /Tesla|QtCar/i.test(navigator.userAgent), flip = false;
const SOLO = { ArrowLeft: '0l', KeyA: '0l', ArrowRight: '0r', KeyD: '0r', ArrowUp: '0u', KeyW: '0u', ArrowDown: '0d', KeyS: '0d', Space: '0fire', ShiftLeft: '0boost', ShiftRight: '0boost' };
const DUO = { KeyA: '0l', KeyD: '0r', KeyW: '0u', KeyS: '0d', Space: '0fire', ShiftLeft: '0boost', ArrowLeft: '1l', ArrowRight: '1r', ArrowUp: '1u', ArrowDown: '1d', Slash: '1fire', Enter: '1fire', Period: '1boost', ShiftRight: '1boost' };
const ACT1 = { KeyE: ['net', 0], KeyN: ['net', 0], KeyQ: ['roll', 0], KeyX: ['roll', 0] }, ACT2 = { KeyE: ['net', 0], KeyQ: ['roll', 0], Comma: ['net', 1], KeyM: ['roll', 1] }, ANY = { KeyP: ['pause'], Escape: ['pause'], KeyU: ['mute'] };
const NAV = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Enter: 'ok', Space: 'ok' };
export const isTouch = () => touch; export const setFlip = v => { flip = v; }; export function setDuo(on) { duo = on; release(); }
export function release() { keys.clear(); held.forEach(h => h.clear()); letGo.forEach(f => f()); }
export function initInput(h) {
  H = h; if (touch) document.body.classList.add('touching');
  addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (NAV[e.code] && H.nav(NAV[e.code])) { e.preventDefault(); return; } if (/^(Arrow|Space|Slash)/.test(e.code)) e.preventDefault(); if (e.repeat) return; keys.add((duo ? DUO : SOLO)[e.code]); const a = ANY[e.code] || (duo ? ACT2 : ACT1)[e.code]; if (a) H[a[0]](a[1]); });
  addEventListener('keyup', e => keys.delete((duo ? DUO : SOLO)[e.code])); addEventListener('blur', release); addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !touch) { touch = true; document.body.classList.add('touching'); } }, true);
}
/** One player's on-screen stick and buttons. Every finger is followed separately, so four hands can play at once. */
export function bindPads(root, p) {
  const s = root.querySelector('.stick'), base = s.firstElementChild, knob = base.firstElementChild; let id = null, x0 = 0, y0 = 0, R = 60;
  const set = (x, y) => { const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick[p] = [x, y]; knob.style.transform = `translate(${x * R * .8}px,${y * R * .8}px)`; }, end = () => { id = null; set(0, 0); base.style.transform = ''; base.classList.remove('on'); }; letGo.push(end);
  s.addEventListener('pointerdown', e => { if (id !== null) return; e.preventDefault(); id = e.pointerId; s.setPointerCapture(id); const r = base.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; R = r.width / 2; base.classList.add('on'); if (Math.hypot(e.clientX - cx, e.clientY - cy) < R * 1.1) { x0 = cx; y0 = cy; } else { x0 = e.clientX; y0 = e.clientY; base.style.transform = `translate(${x0 - cx}px,${y0 - cy}px)`; } set((e.clientX - x0) / R, (e.clientY - y0) / R); });
  s.addEventListener('pointermove', e => { if (e.pointerId === id) set((e.clientX - x0) / R, (e.clientY - y0) / R); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) s.addEventListener(t, e => { if (e.pointerId === id) end(); });
  for (const b of root.querySelectorAll('.pads button')) { const k = b.dataset.k, up = () => { b.classList.remove('on'); held[p].delete(k); }; letGo.push(up); b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('on'); if (k === 'net' || k === 'roll') H[k](p); else held[p].add(k); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, up); }
}
const curve = v => { const a = Math.abs(v); return a < .08 ? 0 : Math.sign(v) * ((a - .08) / .92) ** 1.25; };
export function poll() {
  const pads = [...(navigator.getGamepads?.() || [])].filter(q => q?.connected);
  for (let i = 0; i < 2; i++) {
    const has = k => keys.has(i + k), h = held[i]; let x = (has('r') ? 1 : 0) - (has('l') ? 1 : 0) + curve(stick[i][0]), y = (has('u') ? 1 : 0) - (has('d') ? 1 : 0) - curve(stick[i][1]), fire = has('fire') || h.has('fire'), boost = has('boost') || h.has('boost'); const g = pads[i];
    if (g) { const B = n => g.buttons[n]?.pressed || g.buttons[n]?.value > .4, ax = g.axes[0] || 0, ay = g.axes[1] || 0; x += curve(ax) + (B(15) ? 1 : 0) - (B(14) ? 1 : 0); y -= curve(ay) + (B(13) ? 1 : 0) - (B(12) ? 1 : 0); fire ||= B(0) || B(7); boost ||= B(2) || B(6); const w = was[i], edge = (n, on, f) => { if (on && !w[n]) f(); w[n] = on; }; edge('ok', B(0), () => H.nav('ok')); edge('net', B(3) || B(4), () => H.net(i)); edge('roll', B(1) || B(5), () => H.roll(i)); edge('st', B(9), () => H.pause()); for (const [n, on] of [['left', B(14) || ax < -.6], ['right', B(15) || ax > .6], ['up', B(12) || ay < -.6], ['down', B(13) || ay > .6]]) edge(n, on, () => H.nav(n)); }
    const c = v => Math.max(-1, Math.min(1, v)); Object.assign(inputs[i], { x: c(x), y: c(flip ? -y : y), fire, boost });
  }
}
