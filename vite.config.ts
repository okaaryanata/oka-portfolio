import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { resolve } from 'node:path';
const headers = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
  'Cross-Origin-Resource-Policy': 'same-origin',
};
const proxy = {
  '/api': { target: process.env.API_PROXY_TARGET || 'http://127.0.0.1:8081', ws: true },
};
// Vite drops attributes it doesn't know from the built script tag, so this adds the one that holds
// the first paint until the page has rendered. Without it a page change would animate to a blank page.
const paintWithContent: Plugin = {
  name: 'paint-with-content',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: (html) =>
      html.replace('<script type="module"', '<script type="module" blocking="render"'),
  },
};
export default defineConfig({
  plugins: [react(), paintWithContent],
  server: {
    host: '127.0.0.1',
    port: Number(process.env.PORT || 4173),
    strictPort: true,
    headers,
    proxy,
  },
  preview: {
    host: '127.0.0.1',
    port: Number(process.env.PORT || 4173),
    strictPort: true,
    headers,
    proxy,
  },
  build: {
    rolldownOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        projects: resolve(import.meta.dirname, 'projects.html'),
        office: resolve(import.meta.dirname, 'office.html'),
      },
    },
  },
  worker: { format: 'es' },
  test: {
    environment: 'jsdom',
    environmentOptions: { jsdom: { url: 'http://127.0.0.1:4173/' } },
    include: ['tests/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/setup.ts'],
  },
});
