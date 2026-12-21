// Keyboard, touch and gamepad merged into one input state.
export const input = { steer: 0, gas: 0, brake: 0, drift: false, zoom: false };
const keys = new Set(), held = new Set(), prevPad = {}; let stickX = 0, handlers = {}, touch = false; export let padSeen = false;
const MAP = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', Space: 'drift', ShiftLeft: 'zoom', ShiftRight: 'zoom', KeyX: 'zoom' };
export const isTouch = () => touch;
export function initInput(h) {
  handlers = h;
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); if (e.repeat) return; keys.add(MAP[e.code]);
    const a = { KeyB: 'bark', KeyE: 'bark', KeyZ: 'bark', KeyR: 'reset', KeyP: 'pause', Escape: 'pause', KeyM: 'mute' }[e.code]; if (a) handlers[a]?.();
    const n = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', KeyA: 'left', KeyD: 'right', KeyW: 'up', KeyS: 'down', Enter: 'ok', Space: 'ok' }[e.code]; if (n && handlers.nav?.(n)) e.preventDefault();
  });
  addEventListener('keyup', e => keys.delete(MAP[e.code])); addEventListener('blur', () => { keys.clear(); held.clear(); stickX = 0; document.querySelectorAll('#pads .on').forEach(b => b.classList.remove('on')); });
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !touch) { touch = true; document.body.classList.add('touching'); handlers.touch?.(); } }, true);
  addEventListener('contextmenu', e => e.preventDefault());
  const s = document.getElementById('stick'), knob = s.firstElementChild; let id = null, x0 = 0; const set = v => { stickX = Math.max(-1, Math.min(1, v)); knob.style.setProperty('--x', stickX); };
  s.addEventListener('pointerdown', e => { e.preventDefault(); id = e.pointerId; s.setPointerCapture(id); const r = knob.getBoundingClientRect(); x0 = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top - 30 ? r.left + r.width / 2 : e.clientX; set((e.clientX - x0) / 55); });
  s.addEventListener('pointermove', e => { if (e.pointerId === id) set((e.clientX - x0) / 55); }); for (const t of ['pointerup', 'pointercancel']) s.addEventListener(t, e => { if (e.pointerId === id) { id = null; set(0); } });
  for (const b of document.querySelectorAll('#pads button')) { const k = b.dataset.k; b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('on'); if (k === 'bark') handlers.bark?.(); else held.add(k); }); for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { b.classList.remove('on'); held.delete(k); }); }
}
export function poll() {
  let steer = (keys.has('l') ? 1 : 0) - (keys.has('r') ? 1 : 0) - stickX, gas = keys.has('u') ? 1 : 0, brake = keys.has('d') || held.has('brake') ? 1 : 0, drift = keys.has('drift') || held.has('drift'), zoom = keys.has('zoom') || held.has('zoom');
  if (touch && !padSeen && !brake) gas = 1; // auto-accelerate on touch
  const p = [...(navigator.getGamepads?.() || [])].find(q => q && q.connected);
  if (p) {
    const B = i => p.buttons[i]?.pressed || p.buttons[i]?.value > .4, ax = p.axes[0] || 0, ay = p.axes[1] || 0; if (p.buttons.some(b => b.pressed)) padSeen = true;
    if (Math.abs(ax) > .14) steer -= Math.sign(ax) * (Math.abs(ax) - .14) / .86; if (B(14)) steer += 1; if (B(15)) steer -= 1;
    gas = Math.max(gas, p.buttons[7]?.value || 0, B(0) ? 1 : 0); brake = Math.max(brake, p.buttons[6]?.value || 0, B(1) ? 1 : 0); drift ||= B(5) || B(4); zoom ||= B(2);
    const edge = (n, on, f) => { if (on && !prevPad[n]) f(); prevPad[n] = on; };
    edge('y', B(3), () => handlers.bark?.()); edge('st', B(9), () => handlers.pause?.()); edge('bk', B(8), () => handlers.reset?.()); edge('ok', B(0), () => handlers.nav?.('ok')); edge('l', B(14) || ax < -.6, () => handlers.nav?.('left')); edge('r', B(15) || ax > .6, () => handlers.nav?.('right')); edge('u', B(12) || ay < -.6, () => handlers.nav?.('up')); edge('d', B(13) || ay > .6, () => handlers.nav?.('down'));
  }
  input.steer = Math.max(-1, Math.min(1, steer)); input.gas = gas; input.brake = brake; input.drift = drift; input.zoom = zoom; return input;
}
