import { defineConfig } from 'vite';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, resolve, join } from 'node:path';
const here = import.meta.dirname, site = resolve(here, '../../site/static');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
// While developing, the published games, emulators and ScummVM are served straight from site/static.
const siteFiles = {
  name: 'site-files',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      let p = decodeURIComponent(req.url.split('?')[0]); if (/^\/arcade\/(retro\/|adventure\/)?(index\.html)?$/.test(p)) return next();
      if (p.endsWith('/')) p += 'index.html';
      const f = join(site, p); if (!f.startsWith(site) || !existsSync(f) || !statSync(f).isFile() || existsSync(join(here, 'public', p.replace(/^\/arcade\//, '')))) return next();
      res.setHeader('Content-Type', MIME[extname(f)] || 'application/octet-stream'); res.setHeader('Content-Length', statSync(f).size); createReadStream(f).pipe(res);
    });
  },
};
// Car browsers lag behind desktop Chrome, so compile newer syntax down.
export default defineConfig({
  base: '/arcade/', plugins: [siteFiles],
  build: { target: 'chrome80', cssTarget: 'chrome80', assetsDir: 'home/app', chunkSizeWarningLimit: 900, rollupOptions: { input: { home: resolve(here, 'index.html'), retro: resolve(here, 'retro/index.html'), adventure: resolve(here, 'adventure/index.html') } } },
});
