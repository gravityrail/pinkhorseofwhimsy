// Keyboard, touch, mouse and gamepad merged into one state. x is right, y is climb. ax/ay are set only while a mouse is steering.
export const input = { x: 0, y: 0, ax: null, ay: null, fire: false, boost: false };
const keys = new Set(), held = new Set(), was = {}; let stick = [0, 0], H = {}, touch = /Tesla|QtCar/i.test(navigator.userAgent), flip = false, mouse = null, mouseFire = false, letGo = [];
const KEY = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', Space: 'fire', ShiftLeft: 'boost', ShiftRight: 'boost' }, ACT = { KeyE: 'bomb', KeyB: 'bomb', KeyQ: 'roll', KeyX: 'roll', KeyP: 'pause', Escape: 'pause', KeyM: 'mute' }, NAV = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Enter: 'ok', Space: 'ok' };
export const isTouch = () => touch, setFlip = v => { flip = v; };
export function release() { keys.clear(); held.clear(); mouseFire = false; letGo.forEach(f => f()); }
export function initInput(h) {
  H = h; if (touch) document.body.classList.add('touching');
  addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (NAV[e.code] && H.nav(NAV[e.code])) { e.preventDefault(); return; } if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); if (e.repeat) return; if (KEY[e.code]) { keys.add(KEY[e.code]); mouse = null; } const a = ACT[e.code]; if (a) H[a](); });
  addEventListener('keyup', e => keys.delete(KEY[e.code])); addEventListener('blur', release); addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !touch) { touch = true; document.body.classList.add('touching'); } if (e.pointerType === 'mouse' && e.target.id === 'c') { if (e.button === 2) H.bomb(); else mouseFire = true; } }, true); addEventListener('pointerup', () => { mouseFire = false; });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !touch && (Math.abs(e.movementX) + Math.abs(e.movementY) > 1)) mouse = [(e.clientX / innerWidth * 2 - 1) * 1.25, (1 - e.clientY / innerHeight * 2) * 1.25]; });
}
/** The on-screen stick and buttons. Every finger is followed separately. */
export function bindPads(root) {
  const s = root.querySelector('.stick'), base = s.firstElementChild, knob = base.firstElementChild; let id = null, x0 = 0, y0 = 0, R = 60;
  const set = (x, y) => { const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick = [x, y]; knob.style.transform = `translate(${x * R * .8}px,${y * R * .8}px)`; }, end = () => { id = null; set(0, 0); base.style.transform = ''; base.classList.remove('on'); }; letGo.push(end);
  s.addEventListener('pointerdown', e => { if (id !== null) return; e.preventDefault(); id = e.pointerId; s.setPointerCapture(id); const r = base.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; R = r.width / 2; base.classList.add('on'); if (Math.hypot(e.clientX - cx, e.clientY - cy) < R * 1.1) { x0 = cx; y0 = cy; } else { x0 = e.clientX; y0 = e.clientY; base.style.transform = `translate(${x0 - cx}px,${y0 - cy}px)`; } set((e.clientX - x0) / R, (e.clientY - y0) / R); });
  s.addEventListener('pointermove', e => { if (e.pointerId === id) set((e.clientX - x0) / R, (e.clientY - y0) / R); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) s.addEventListener(t, e => { if (e.pointerId === id) end(); });
  for (const b of root.querySelectorAll('.pads button')) { const k = b.dataset.k, up = () => { b.classList.remove('on'); held.delete(k); }; letGo.push(up); b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('on'); if (k === 'bomb' || k === 'roll') H[k](); else held.add(k); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, up); }
}
const curve = v => { const a = Math.abs(v); return a < .08 ? 0 : Math.sign(v) * ((a - .08) / .92) ** 1.2; }, c1 = v => Math.max(-1, Math.min(1, v));
export function poll() {
  const has = k => keys.has(k); let x = (has('r') ? 1 : 0) - (has('l') ? 1 : 0) + curve(stick[0]), y = (has('u') ? 1 : 0) - (has('d') ? 1 : 0) - curve(stick[1]), fire = has('fire') || held.has('fire') || mouseFire, boost = has('boost') || held.has('boost'); const g = [...(navigator.getGamepads?.() || [])].find(q => q?.connected);
  if (g) { const B = n => g.buttons[n]?.pressed || g.buttons[n]?.value > .4, ax = g.axes[0] || 0, ay = g.axes[1] || 0; x += curve(ax) + (B(15) ? 1 : 0) - (B(14) ? 1 : 0); y -= curve(ay) + (B(13) ? 1 : 0) - (B(12) ? 1 : 0); fire ||= B(0) || B(7); boost ||= B(2) || B(6); const edge = (n, on, f) => { if (on && !was[n]) f(); was[n] = on; }; edge('ok', B(0), () => H.nav('ok')); edge('bomb', B(3) || B(5), () => H.bomb()); edge('roll', B(1) || B(4), () => H.roll()); edge('st', B(9), () => H.pause()); for (const [n, on] of [['left', B(14) || ax < -.6], ['right', B(15) || ax > .6], ['up', B(12) || ay < -.6], ['down', B(13) || ay > .6]]) edge(n, on, () => H.nav(n)); if (x || y) mouse = null; }
  if (stick[0] || stick[1]) mouse = null; input.x = c1(x); input.y = c1(flip ? -y : y); input.ax = mouse ? c1(mouse[0]) : null; input.ay = mouse ? c1(mouse[1]) : null; input.fire = fire; input.boost = boost; return input;
}
