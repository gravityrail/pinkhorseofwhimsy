// Edits the hidden games list. The PIN comes from the PIN variable so it never lands in the repo:
//   PIN=1234 node tools/vault.mjs list
//   PIN=1234 node tools/vault.mjs add '{"id":"x","title":"X","url":"/x-7f3k/","blurb":"…","color":"#ff4fa3","color2":"#ffc94a","tags":[]}'
//   PIN=1234 node tools/vault.mjs remove x
//   PIN=1234 node tools/vault.mjs change-pin 5678
//   PIN=1234 node tools/vault.mjs create          (starts a fresh, empty vault)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { webcrypto as wc } from 'node:crypto';
import { decrypt } from '../src/vault.js';
const FILE = process.env.VAULT || new URL('../public/home/vault.json', import.meta.url), ROUNDS = 1_000_000, [cmd, arg] = process.argv.slice(2); let pin = process.env.PIN || '';
const good = p => /^\d{4}$/.test(p), die = m => { console.error(m); process.exit(1); }, b64 = b => Buffer.from(b).toString('base64'); if (!good(pin)) die('Set PIN to the four-digit code.');
async function save(games) { const salt = wc.getRandomValues(new Uint8Array(16)), iv = wc.getRandomValues(new Uint8Array(12)), base = await wc.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']), key = await wc.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ROUNDS }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']); let text = JSON.stringify(games); text += ' '.repeat(2048 - Buffer.byteLength(text) % 2048); writeFileSync(FILE, JSON.stringify({ rounds: ROUNDS, salt: b64(salt), iv: b64(iv), data: b64(await wc.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text))) }) + '\n'); }
if (cmd === 'create') { if (existsSync(FILE)) die('A vault already exists. Delete it first if you mean to start over.'); await save([]); console.log('Created an empty vault.'); process.exit(); }
let games; try { games = await decrypt(JSON.parse(readFileSync(FILE)), pin, wc.subtle); } catch (e) { die('Wrong PIN, or no vault yet.'); }
if (cmd === 'list') console.log(JSON.stringify(games, null, 2));
else if (cmd === 'add') { const g = JSON.parse(arg); if (!g.id || !g.title || !(g.url || g.action)) die('A game needs id, title and url.'); await save([...games.filter(x => x.id !== g.id), { blurb: '', color: '#ff4fa3', color2: '#ffc94a', tags: [], art: null, ...g }]); console.log('Saved. Now run npm run publish-site.'); }
else if (cmd === 'remove') { await save(games.filter(x => x.id !== arg)); console.log('Removed. Now run npm run publish-site.'); }
else if (cmd === 'change-pin') { if (!good(arg || '')) die('The new PIN needs four digits.'); pin = arg; await save(games); console.log('PIN changed. Now run npm run publish-site.'); }
else die('Commands: list, add, remove, change-pin, create');
