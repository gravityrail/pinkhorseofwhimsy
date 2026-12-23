import { defineConfig } from 'vite';
// Car browsers lag behind desktop Chrome, so compile newer syntax down.
export default defineConfig({ build: { chunkSizeWarningLimit: 900, target: 'chrome80', cssTarget: 'chrome80' }, server: { strictPort: true } });
