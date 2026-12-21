import fs from 'node:fs';
import { Town } from '../src/town.js';
const d = new URL('../public/data/', import.meta.url);
const buf = f => { const b = fs.readFileSync(new URL(f, d)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
export const loadTown = () => new Town(JSON.parse(fs.readFileSync(new URL('town.json', d))), new Int16Array(buf('height.bin')), new Uint16Array(buf('trees.bin')));
