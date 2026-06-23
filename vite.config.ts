import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

function pagesBase() {
  if (process.env.GITHUB_PAGES_BASE) return process.env.GITHUB_PAGES_BASE;
  if (process.env.VITE_BASE_PATH) return process.env.VITE_BASE_PATH;
  return '/learn-atlas/';
}

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'serve' ? '/' : pagesBase(),
  server: {
    port: 5182,
    strictPort: true,
    open: '/',
  },
}));
