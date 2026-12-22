// Hidden games. The list is encrypted with a key made from the PIN, so it is not readable in the page.
// Four digits can still be guessed offline by someone determined; this keeps kids and passers-by out, not hackers.
const LOCK = 'phx-vault-tries', OPEN = 'phx-vault-open', un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const FREE = 4;
/** Seconds to wait after this many wrong tries in a row. */
export const penalty = n => n <= FREE ? 0 : Math.min(3600, 30 * 2 ** (n - FREE - 1));
export async function decrypt(v, pin, subtle = crypto.subtle) { const base = await subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']), key = await subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: un(v.salt), iterations: v.rounds }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']); return JSON.parse(new TextDecoder().decode(await subtle.decrypt({ name: 'AES-GCM', iv: un(v.iv) }, key, un(v.data)))); }
const tries = () => { try { return JSON.parse(localStorage.getItem(LOCK)) || { n: 0, until: 0 }; } catch (e) { return { n: 0, until: 0 }; } };
export const waiting = () => Math.max(0, Math.ceil((tries().until - Date.now()) / 1000));
export const opened = () => { try { return JSON.parse(sessionStorage.getItem(OPEN)); } catch (e) { return null; } };
export const relock = () => sessionStorage.removeItem(OPEN);
export async function unlock(pin) {
  if (waiting()) return { wait: waiting() }; const r = await fetch('/arcade/home/vault.json', { cache: 'no-cache' }); if (!r.ok) throw new Error('offline'); const v = await r.json();
  try { const games = await decrypt(v, pin); localStorage.removeItem(LOCK); sessionStorage.setItem(OPEN, JSON.stringify(games)); return { games }; }
  catch (e) { if (e.name !== 'OperationError') throw e; const t = tries(); t.n++; t.until = Date.now() + penalty(t.n) * 1000; localStorage.setItem(LOCK, JSON.stringify(t)); return { wrong: true, wait: waiting(), left: Math.max(0, FREE + 1 - t.n) }; }
}
