import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
// The shared "hold Select + Start to leave" script lives with the arcade; serve it while developing too.
const arcade = { name: 'arcade-exit', configureServer: s => { s.middlewares.use('/arcade/exit.js', (q, r) => { r.setHeader('content-type', 'text/javascript'); r.end(readFileSync(new URL('../../site/static/arcade/exit.js', import.meta.url))); }); } };
// Car browsers lag behind desktop Chrome, so compile newer syntax down.
export default defineConfig({ plugins: [arcade], build: { target: 'chrome80', cssTarget: 'chrome80' }, server: { strictPort: true } });
