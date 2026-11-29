import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // Allows opening dist/index.html directly or running from any subpath/server
  plugins: [react()],
  server: {
    host: true, // Listen on all network addresses (localhost, 127.0.0.1, 0.0.0.0, LAN)
    port: 5173,
  },
  preview: {
    host: true,
    port: 5173,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
  },
});
