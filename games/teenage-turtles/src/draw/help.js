// Which button does what, drawn as little key caps for whatever the player is holding. Touch players need none of this: their buttons say so.
import { rect, text, textW } from './pix.js';
import { view as V } from './scene.js';
import { device, padNames, padCount } from '../input.js';
const PAD = (move = 'STICK') => { const n = padNames(); return [[move, 'MOVE'], [n.hide, 'HIDE'], [n.bite, 'CHOMP']]; };
export function rows(two) { // one row for each player
  if (device.kind === 'touch') return [];
  if (!two) return [device.kind === 'pad' ? PAD() : [['ARROWS', 'MOVE'], ['SPACE', 'HIDE'], ['X', 'CHOMP']]];
  const n = padCount(); return [n ? PAD() : [['WASD', 'MOVE'], ['F', 'HIDE'], ['G', 'CHOMP']], n > 1 ? PAD() : [['ARROWS', 'MOVE'], ['K', 'HIDE'], ['L', 'CHOMP']]];
}
const wide = items => items.reduce((n, [k, l]) => n + textW(k) + 8 + (l ? textW(l) + 4 : 0) + 10, -10);
export function row(g, items, cx, y, col = '#d9d4ff') {
  let x = Math.round(cx - wide(items) / 2);
  for (const [k, l] of items) {
    const w = textW(k) + 8; rect(g, '#120a24', x - 1, y - 1, w + 2, 14); rect(g, '#8a80b8', x, y, w, 12); rect(g, '#f4f0ff', x, y, w, 10); text(g, k, x + 4, y + 1, '#2a1b4a', { shadow: null }); x += w + 4;
    if (l) { text(g, l, x, y + 2, col); x += textW(l); } x += 10;
  }
}
export function controls(g, two, bottom) { // stacked rows, the last one ending at `bottom`
  const r = rows(two); r.forEach((items, i) => row(g, items, V.W / 2, bottom - 12 - (r.length - 1 - i) * 16, two ? ['#ff9a9a', '#8fe8ff'][i] : '#d9d4ff')); return r.length * 16;
}
export function choosing(g, y, back) { if (device.kind === 'touch') return false; const n = padNames(), pad = device.kind === 'pad'; row(g, [[pad ? 'STICK' : 'ARROWS', 'CHOOSE'], [pad ? n.hide : 'ENTER', 'OK'], ...(back ? [[pad ? n.back : 'ESC', 'BACK']] : [])], V.W / 2, y); return true; }
