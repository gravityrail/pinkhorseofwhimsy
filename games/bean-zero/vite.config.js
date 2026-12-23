import { defineConfig } from 'vite';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';

const here = import.meta.dirname;
const arcadeRoot = resolve(here, '../../site/static/arcade');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
};

const arcadeMiddleware = {
  name: 'arcade-static-middleware',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const rawUrl = req.url || '';
      const cleanPath = decodeURIComponent(rawUrl.split('?')[0]);
      if (!cleanPath.startsWith('/arcade/')) return next();

      let rel = cleanPath.slice('/arcade/'.length);
      if (!rel || rel.endsWith('/')) rel += 'index.html';

      const filePath = resolve(join(arcadeRoot, rel));
      if ((filePath !== arcadeRoot && !filePath.startsWith(arcadeRoot + sep)) || !existsSync(filePath) || !statSync(filePath).isFile()) {
        return next();
      }

      res.setHeader('Content-Type', MIME[extname(filePath)] || 'application/octet-stream');
      res.setHeader('Content-Length', statSync(filePath).size);
      createReadStream(filePath).pipe(res);
    });
  },
};

export default defineConfig({
  plugins: [arcadeMiddleware],
  build: {
    target: 'chrome80',
    cssTarget: 'chrome80',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
});
