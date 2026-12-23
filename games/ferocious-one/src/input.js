// Keyboard and mouse, touch and gamepad merged into one state. my is forward, mx is right. Swipe, pounce and sight are set for one step only.
export const input = { mx: 0, my: 0, yaw: 0, pitch: 0, jump: false, run: false, stalk: false, swipe: false, pounce: false, sight: false };
const { min, max, hypot, sign, abs } = Math, keys = new Set(), was = {}, cl = (v, a, b) => max(a, min(b, v)); let H = {}, touch = /Tesla|QtCar/i.test(navigator.userAgent), canvas, stick = [0, 0], jumpDown = false, letGo = [], turn = 0, sens = 1, lastPad = 0, mode = touch ? 'touch' : 'keys', creep = false;
export const kind = () => mode, setSens = v => { sens = v; }, isTouch = () => touch;
const use = m => { if (mode === m) return; mode = m; document.body.dataset.with = m; H.changed?.(m); };
const HOLD = { KeyW: 'u', ArrowUp: 'u', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', ArrowRight: 'tr', ShiftLeft: 'run', ShiftRight: 'run', KeyC: 'stalk', ControlLeft: 'stalk', Space: 'jump', KeyR: 'lu', KeyV: 'ld' }, ACT = { KeyE: 'pounce', KeyF: 'pounce', KeyJ: 'swipe', KeyX: 'swipe', KeyQ: 'sight', KeyH: 'sight', KeyP: 'pause', Escape: 'pause', KeyM: 'mute' }, NAV = { Enter: 'ok', Space: 'ok', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Escape: 'back' };
export function release() { keys.clear(); jumpDown = false; stick = [0, 0]; for (const f of letGo) f(); }
export const lock = () => { if (!touch && canvas.requestPointerLock && document.pointerLockElement !== canvas) { try { canvas.requestPointerLock()?.catch?.(() => {}); } catch { /* dragging still works */ } } }, unlock = () => { if (document.pointerLockElement) document.exitPointerLock(); };
const act = a => { if (a === 'pause' || a === 'mute') H[a](); else input[a] = true; };
export function initInput(el, h) {
  canvas = el; H = h; document.body.dataset.with = mode; if (touch) document.body.classList.add('touching');
  addEventListener('keydown', e => { if (e.metaKey || e.altKey) return; use('keys'); if (NAV[e.code] && H.nav(NAV[e.code])) { e.preventDefault(); return; } if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); if (e.repeat) return; if (HOLD[e.code]) keys.add(HOLD[e.code]); if (ACT[e.code]) act(ACT[e.code]); });
  addEventListener('keyup', e => keys.delete(HOLD[e.code])); addEventListener('blur', release); addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { if (!touch) { touch = true; document.body.classList.add('touching'); } use('touch'); } }, true);
  let drag = false; canvas.addEventListener('mousedown', e => { if (touch) return; use('keys'); if (!H.playing()) return; const on = document.pointerLockElement === canvas; if (!on) lock(); drag = true; if (e.button === 2) input.pounce = true; else if (on || !canvas.requestPointerLock) input.swipe = true; }); addEventListener('mouseup', () => { drag = false; });
  addEventListener('mousemove', e => { if (touch || !H.playing() || !(document.pointerLockElement === canvas || drag)) return; look(cl(e.movementX, -160, 160) * .0023, cl(e.movementY, -160, 160) * .0023); });
  document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && !touch && mode === 'keys') H.unlocked?.(); });
}
const look = (dx, dy) => { input.yaw -= dx * sens; input.pitch = cl(input.pitch - dy * sens, -1.35, 1.35); };
/** The on-screen controls: a stick wherever the left thumb lands, looking around with the right thumb, and buttons. */
export function bindPads(root) {
  const s = root.querySelector('.stick'), base = s.firstElementChild, knob = base.firstElementChild; let id = null, x0 = 0, y0 = 0, R = 60; const set = (x, y) => { const l = hypot(x, y); if (l > 1) { x /= l; y /= l; } stick = [x, y]; knob.style.transform = `translate(${x * R * .75}px,${y * R * .75}px)`; base.classList.toggle('full', l > .92); }, end = () => { id = null; set(0, 0); base.style.transform = ''; base.classList.remove('on'); }; letGo.push(end);
  s.addEventListener('pointerdown', e => { if (id !== null) return; e.preventDefault(); id = e.pointerId; s.setPointerCapture(id); const r = base.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; R = r.width / 2; x0 = e.clientX; y0 = e.clientY; base.classList.add('on'); base.style.transform = `translate(${x0 - cx}px,${y0 - cy}px)`; set(0, 0); });
  s.addEventListener('pointermove', e => { if (e.pointerId === id) set((e.clientX - x0) / R, (e.clientY - y0) / R); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) s.addEventListener(t, e => { if (e.pointerId === id) end(); });
  const pan = (el, tap) => { let q = null, x = 0, y = 0; letGo.push(() => { q = null; }); el.addEventListener('pointerdown', e => { if (q !== null) return; e.preventDefault(); q = e.pointerId; x = e.clientX; y = e.clientY; el.setPointerCapture(q); tap?.(true); }); el.addEventListener('pointermove', e => { if (e.pointerId !== q) return; const k = 3.6 / max(500, min(innerWidth, innerHeight * 1.5)); look((e.clientX - x) * k, (e.clientY - y) * k * .8); x = e.clientX; y = e.clientY; }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, e => { if (e.pointerId === q) { q = null; tap?.(false); } }); };
  pan(root.querySelector('.look')); for (const b of root.querySelectorAll('.pads button')) { const k = b.dataset.k; letGo.push(() => b.classList.remove('on')); /* a finger on a button can also slide to look around */ pan(b, on => { b.classList.toggle('on', on); if (k === 'jump') jumpDown = on; else if (on) input[k] = true; }); }
}
const curve = v => { const a = abs(v); return a < .12 ? 0 : sign(v) * ((a - .12) / .88) ** 1.4; };
export function poll(dt) {
  const k = n => keys.has(n) ? 1 : 0; let mx = k('r') - k('l'), my = k('u') - k('d'), run = !!k('run'), stalk = !!k('stalk'), jump = !!k('jump') || jumpDown, tx = k('tr') - k('tl'), ty = k('ld') - k('lu');
  if (stick[0] || stick[1]) { const l = hypot(stick[0], stick[1]), f = l < .14 ? 0 : 1; mx += stick[0] * f; my -= stick[1] * f; run ||= l > .97; stalk ||= l < .5; }
  const g = [...(navigator.getGamepads?.() || [])].find(q => q?.connected && q.buttons.length > 9);
  if (g) {
    const B = n => g.buttons[n]?.pressed || g.buttons[n]?.value > .4, ax = curve(g.axes[0] || 0), ay = curve(g.axes[1] || 0), rx = curve(g.axes[2] || 0), ry = curve(g.axes[3] || 0), edge = (n, on, f) => { if (on && !was[n]) f(); was[n] = on; }; if (ax || ay || rx || ry || g.buttons.some(b => b.pressed)) use('pad'); mx += ax + (B(15) ? 1 : 0) - (B(14) ? 1 : 0); my -= ay - (B(12) ? 1 : 0) + (B(13) ? 1 : 0); const l = hypot(ax, ay); if (l) { run ||= l > .9 || B(10); stalk ||= l < .4; } stalk ||= B(6) || creep; look(rx * dt * 2.9, ry * dt * 2);
    edge('ok', B(0), () => { was.menu = H.nav('ok'); }); if (!B(0)) was.menu = false; jump ||= B(0) && !was.menu; edge('b', B(1), () => { if (!H.nav('back')) input.pounce = true; }); edge('rt', B(7), () => { input.swipe = true; }); edge('x', B(2), () => { input.swipe = true; }); edge('y', B(3), () => { input.sight = true; }); edge('lb', B(4), () => { input.sight = true; }); edge('rb', B(5), () => { input.pounce = true; }); edge('st', B(9) && !B(8), () => H.pause()); for (const [n, on] of [['left', B(14) || ax < -.6], ['right', B(15) || ax > .6], ['up', B(12) || ay < -.6], ['down', B(13) || ay > .6]]) edge(n, on, () => H.nav(n));
  }
  turn += (tx - turn) * (1 - Math.exp(-dt * 9)); look(turn * dt * 2.3, ty * dt * 1.4); input.mx = cl(mx, -1, 1); input.my = cl(my, -1, 1); input.run = run; input.stalk = stalk && !run; input.jump = jump; return input;
}
export const done = () => { input.swipe = input.pounce = input.sight = false; };
