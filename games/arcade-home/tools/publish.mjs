// Copies the build into site/static/arcade without touching the games, sounds and emulators that live there.
import { cpSync, rmSync } from 'node:fs';
const dist = new URL('../dist/', import.meta.url), out = new URL('../../../site/static/arcade/', import.meta.url);
for (const p of ['home', 'retro', 'adventure', 'index.html']) rmSync(new URL(p, out), { recursive: true, force: true }); cpSync(dist, out, { recursive: true }); console.log('Published to site/static/arcade');
