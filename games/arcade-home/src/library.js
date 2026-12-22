// Your own games, kept only in this browser (IndexedDB). Nothing is uploaded.
import { systemFor, SYSTEMS } from './catalog.js';
const open = () => new Promise((ok, no) => { const r = indexedDB.open('phx-library', 1); r.onupgradeneeded = () => r.result.createObjectStore('games', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const run = async (mode, f) => { const db = await open(); return new Promise((ok, no) => { const t = db.transaction('games', mode), r = f(t.objectStore('games')); t.oncomplete = () => { db.close(); ok(r && r.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; }); };
const COLOURS = [['#ff5d8f', '#ffd166'], ['#3ec1d3', '#ff9a00'], ['#8f6bff', '#5ef2c2'], ['#ff8552', '#5b8def'], ['#5cc26b', '#ff6fb5']];
export const nice = f => decodeURIComponent(String(f).split(/[?#]/)[0].split('/').pop()).replace(/\.[a-z0-9]+$/i, '').replace(/[\[(].*?[\])]/g, '').replace(/[_.]+/g, ' ').replace(/\s+/g, ' ').trim() || 'My Game';
export const list = () => run('readonly', s => s.getAll()).then(a => a.sort((x, y) => x.title.localeCompare(y.title)), () => []);
export const get = id => run('readonly', s => s.get(id));
export const remove = id => run('readwrite', s => s.delete(id));
export const card = (g, i = 0) => ({ id: g.id, mine: true, title: g.title, system: g.system, blurb: 'From your own collection.', color: COLOURS[i % 5][0], color2: COLOURS[i % 5][1], tags: ['My game'] });
const store = g => run('readwrite', s => s.put(g));
const id = () => 'my-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export async function addFile(file, system) { const sys = system || systemFor(file.name); if (!sys) throw new Error('I don’t know which machine “' + file.name + '” is for. Unzip it first, or pick the machine.'); await store({ id: id(), title: nice(file.name), system: sys, file: file.name, data: await file.arrayBuffer() }); return 1; }
/** Reads a library list: [{ title, system, url }] or { games: [...] }. Addresses may be relative to the list. */
export function parseList(json, base) { const a = Array.isArray(json) ? json : json && json.games; if (!Array.isArray(a)) throw new Error('That list isn’t in a shape I can read.'); return a.map(g => { if (!g || typeof g.url !== 'string') return null; let u; try { u = new URL(g.url, base); } catch (e) { return null; } if (!/^https?:$/.test(u.protocol)) return null; const system = SYSTEMS[g.system] ? g.system : systemFor(u.pathname); return system ? { title: String(g.title || nice(u.pathname)).slice(0, 80), system, url: u.href, file: decodeURIComponent(u.pathname.split('/').pop()) } : null; }).filter(Boolean); }
export async function addLink(link, system) {
  let u; try { u = new URL(link.trim()); } catch (e) { throw new Error('That doesn’t look like a web address.'); } if (!/^https?:$/.test(u.protocol)) throw new Error('Use a link that starts with https.');
  let r; try { r = await fetch(u.href); } catch (e) { throw new Error('Couldn’t reach that link. The site has to allow downloads from other pages (CORS).'); } if (!r.ok) throw new Error('That link answered with an error (' + r.status + ').');
  if (/\.json$/i.test(u.pathname)) { const games = parseList(await r.json(), u.href); if (!games.length) throw new Error('No playable games in that list.'); for (const g of games) await store({ id: id(), ...g }); return games.length; }
  const name = decodeURIComponent(u.pathname.split('/').pop()), sys = system || systemFor(name); if (!sys) throw new Error('Pick which machine this game is for.'); await store({ id: id(), title: nice(name), system: sys, file: name, data: await r.arrayBuffer() }); return 1;
}
