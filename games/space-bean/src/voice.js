// The recorded lines: how long each one is, and how open the speaker's mouth is at any moment. No sound code here, so it can be tested.
import V from './voices.json' with { type: 'json' };
export const spoken = id => V[id]?.d || 0;
/** 0 is shut, 1 is wide open. */
export function mouthAt(id, t) { const m = V[id]?.m; if (!m || t < 0) return 0; const k = t * 20, i = Math.floor(k), a = +(m[i] || 0), b = +(m[i + 1] || 0); return (a + (b - a) * (k - i)) / 9; }
export const has = id => id in V;
