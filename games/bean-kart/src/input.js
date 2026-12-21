// Keyboard, touch and gamepad merged into one input state per player.
const blank = () => ({ steer: 0, gas: 0, brake: 0, drift: false, zoom: false });
export const inputs = [blank(), blank()];
const keys = new Set(), held = [new Set(), new Set()], stick = [0, 0], padSeen = [false, false], prevPad = [{}, {}]; let handlers = {}, duo = false, auto = true;
// The Tesla browser is a touchscreen even before the first tap tells us so.
let touch = /Tesla|QtCar/i.test(navigator.userAgent);
const SOLO = { ArrowLeft: '0l', KeyA: '0l', ArrowRight: '0r', KeyD: '0r', ArrowUp: '0u', KeyW: '0u', ArrowDown: '0d', KeyS: '0d', Space: '0drift', ShiftLeft: '0zoom', ShiftRight: '0zoom', KeyX: '0zoom' };
const DUO = { KeyA: '0l', KeyD: '0r', KeyW: '0u', KeyS: '0d', Space: '0drift', ShiftLeft: '0zoom', ArrowLeft: '1l', ArrowRight: '1r', ArrowUp: '1u', ArrowDown: '1d', Slash: '1drift', Period: '1zoom', ShiftRight: '1zoom' };
const ACT = { KeyB: ['bark', 0], KeyE: ['bark', 0], KeyZ: ['bark', 0], Comma: ['bark', 1], KeyR: ['reset', 0], KeyP: ['pause'], Escape: ['pause'], KeyM: ['mute'] };
const NAV = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', KeyA: 'left', KeyD: 'right', KeyW: 'up', KeyS: 'down', Enter: 'ok', Space: 'ok' };
export const isTouch = () => touch;
export function setDuo(on) { duo = on; release(); }
/** Whether karts drive themselves on a touchscreen. When off, players hold the GO button. */
export function setAuto(on) { auto = on; }
const letGo = []; function release() { keys.clear(); held.forEach(h => h.clear()); letGo.forEach(f => f()); }
export function initInput(h) {
  handlers = h; if (touch) document.body.classList.add('touching');
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(Arrow|Space|Slash)/.test(e.code)) e.preventDefault(); if (e.repeat) return; keys.add((duo ? DUO : SOLO)[e.code]);
    const a = ACT[e.code]; if (a) handlers[a[0]]?.(duo ? a[1] : 0);
    const n = NAV[e.code]; if (n && handlers.nav?.(n)) e.preventDefault();
  });
  addEventListener('keyup', e => keys.delete((duo ? DUO : SOLO)[e.code])); addEventListener('blur', release);
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !touch) { touch = true; document.body.classList.add('touching'); handlers.touch?.(); } }, true);
  addEventListener('contextmenu', e => e.preventDefault());
}
/** Wire one player's on-screen controls. Every finger is tracked by its own pointer, so both players can hold several at once. */
export function bindPads(root, p) {
  const s = root.querySelector('.stick'), knob = s.firstElementChild; let id = null, x0 = 0, reach = 55; const set = v => { stick[p] = Math.max(-1, Math.min(1, v)); knob.style.setProperty('--x', stick[p]); knob.classList.toggle('l', stick[p] < -.25); knob.classList.toggle('r', stick[p] > .25); };
  s.addEventListener('pointerdown', e => { if (id !== null) return; e.preventDefault(); id = e.pointerId; s.setPointerCapture(id); const r = knob.getBoundingClientRect(); reach = r.width * .27; x0 = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top - 30 ? r.left + r.width / 2 : e.clientX; set((e.clientX - x0) / reach); });
  s.addEventListener('pointermove', e => { if (e.pointerId === id) set((e.clientX - x0) / reach); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) s.addEventListener(t, e => { if (e.pointerId === id) { id = null; set(0); } });
  letGo.push(() => { id = null; set(0); });
  for (const b of root.querySelectorAll('.pads button')) {
    const k = b.dataset.k, up = () => { b.classList.remove('on'); held[p].delete(k); }; letGo.push(up);
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('on'); if (k === 'bark') handlers.bark?.(p); else held[p].add(k); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, up);
  }
}
export function poll() {
  const pads = [...(navigator.getGamepads?.() || [])].filter(q => q && q.connected);
  for (let i = 0; i < (duo ? 2 : 1); i++) {
    const has = k => keys.has(i + k), h = held[i];
    let steer = (has('l') ? 1 : 0) - (has('r') ? 1 : 0) - stick[i], gas = has('u') || h.has('gas') ? 1 : 0, brake = has('d') || h.has('brake') ? 1 : 0, drift = has('drift') || h.has('drift'), zoom = has('zoom') || h.has('zoom');
    if (auto && touch && !padSeen[i] && !brake) gas = 1;
    const p = pads[i];
    if (p) {
      const B = n => p.buttons[n]?.pressed || p.buttons[n]?.value > .4, ax = p.axes[0] || 0, ay = p.axes[1] || 0; if (p.buttons.some(b => b.pressed)) padSeen[i] = true;
      if (Math.abs(ax) > .14) steer -= Math.sign(ax) * (Math.abs(ax) - .14) / .86; if (B(14)) steer += 1; if (B(15)) steer -= 1;
      gas = Math.max(gas, p.buttons[7]?.value || 0, B(0) ? 1 : 0); brake = Math.max(brake, p.buttons[6]?.value || 0, B(1) ? 1 : 0); drift ||= B(5) || B(4); zoom ||= B(2);
      const was = prevPad[i], edge = (n, on, f) => { if (on && !was[n]) f(); was[n] = on; };
      edge('y', B(3), () => handlers.bark?.(i)); edge('st', B(9), () => handlers.pause?.()); edge('bk', B(8), () => handlers.reset?.(i)); edge('ok', B(0), () => handlers.nav?.('ok')); edge('l', B(14) || ax < -.6, () => handlers.nav?.('left')); edge('r', B(15) || ax > .6, () => handlers.nav?.('right')); edge('u', B(12) || ay < -.6, () => handlers.nav?.('up')); edge('d', B(13) || ay > .6, () => handlers.nav?.('down'));
    }
    Object.assign(inputs[i], { steer: Math.max(-1, Math.min(1, steer)), gas, brake, drift, zoom });
  }
}
