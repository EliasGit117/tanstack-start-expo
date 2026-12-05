import { defineConfig } from 'nitro';

// Spike: wrap the Rsbuild-built TanStack Start server (a fetch handler in
// ../dist/server) with standalone Nitro, serving ../dist/client as static.
// Build order: `rsbuild build` first, then `nitro build --dir nitro-rsbuild`.
export default defineConfig({
  compatibilityDate: '2026-12-05',
  serverEntry: '../dist/server/index.js',
  publicAssets: [
    { dir: '../dist/client', baseURL: '/', maxAge: 0 },
    { dir: '../dist/client/assets', baseURL: '/assets', maxAge: 60 * 60 * 24 * 365 }
  ],
  output: {
    dir: '../.output'
  }
});
