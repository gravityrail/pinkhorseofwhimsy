// Keyboard and controllers become the same few actions: left, right, up, down, ok, back, prev, next, all, sound.
const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Enter: 'ok', NumpadEnter: 'ok', Space: 'ok', Escape: 'back', Backspace: 'back', KeyQ: 'prev', PageUp: 'prev', KeyE: 'next', PageDown: 'next', KeyG: 'all', KeyM: 'sound' };
const PAD = { 0: 'ok', 1: 'back', 2: 'sound', 3: 'all', 4: 'prev', 5: 'next', 6: 'prev', 7: 'next', 9: 'ok', 12: 'up', 13: 'down', 14: 'left', 15: 'right' };
const REPEAT = new Set(['left', 'right', 'up', 'down']);
export function listen(act, device) {
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const typing = /INPUT|SELECT|TEXTAREA/.test(e.target.tagName); if (typing && e.code !== 'Escape') return; device('keys'); if (/^(Digit|Numpad)\d$/.test(e.code)) return act('digit', e.repeat, +e.code.slice(-1)); const a = KEYS[e.code]; if (!a || e.repeat && !REPEAT.has(a)) return; e.preventDefault(); act(a, e.repeat); });
  addEventListener('pointerdown', e => device(e.pointerType === 'mouse' ? 'mouse' : 'touch'), true);
  const held = {}; let ready = false;
  return now => {
    const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : [], down = {};
    for (const p of pads) { p.buttons.forEach((b, i) => { if ((b.pressed || b.value > .5) && PAD[i]) down[PAD[i]] = 1; }); const [x = 0, y = 0] = p.axes; if (x < -.55) down.left = 1; if (x > .55) down.right = 1; if (y < -.6) down.up = 1; if (y > .6) down.down = 1; }
    // Ignore buttons still held from the game we just left.
    if (!ready) { if (!Object.keys(down).length) ready = true; else return; }
    for (const a in down) { const h = held[a]; if (!h) { held[a] = { at: now + 330 }; device('pad'); act(a, false); } else if (REPEAT.has(a) && now > h.at) { h.at = now + 120; act(a, true); } } for (const a in held) if (!down[a]) delete held[a];
  };
}
export function rumble(ms = 40, k = .4) { try { for (const p of navigator.getGamepads()) if (p && p.vibrationActuator) p.vibrationActuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: k, weakMagnitude: k }).catch(() => {}); } catch (e) {} try { navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive && navigator.vibrate(Math.min(ms, 30)); } catch (e) {} }
/** Moves focus to the nearest control in a direction. */
export function steer(root, dir) {
  const all = [...root.querySelectorAll('button, a[href], input, select')].filter(e => !e.disabled && e.offsetParent), now = document.activeElement; if (!all.length) return false; if (!all.includes(now)) { all[0].focus(); return true; }
  const a = now.getBoundingClientRect(), cx = a.left + a.width / 2, cy = a.top + a.height / 2; let best, bs = 1e9; for (const e of all) { if (e === now) continue; const b = e.getBoundingClientRect(), dx = b.left + b.width / 2 - cx, dy = b.top + b.height / 2 - cy, main = { left: -dx, right: dx, up: -dy, down: dy }[dir], cross = Math.abs(dir === 'left' || dir === 'right' ? dy : dx); if (main < 6 || (dir === 'left' || dir === 'right') && cross > a.height * .7) continue; const s = main + cross * 2.2; if (s < bs) { bs = s; best = e; } } if (best) { best.focus({ preventScroll: true }); best.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } return !!best;
}
