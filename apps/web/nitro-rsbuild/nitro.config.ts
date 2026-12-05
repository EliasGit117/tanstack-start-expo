import { defineConfig } from 'nitro';

// Wraps the Rsbuild-built TanStack Start server (a fetch handler in
// ../dist/server) with standalone Nitro, serving ../dist/client as static.
// Build order: `rsbuild build` first, then `nitro build --dir nitro-rsbuild`.

// On Vercel, Nitro picks the `vercel` preset and writes the Build Output API
// layout. Vercel only looks for it in `.vercel/output` of the project root
// (apps/web), and Nitro's root here is this folder, so point it one level up.
const isVercel = Boolean(process.env.VERCEL) || process.env.NITRO_PRESET === 'vercel';

export default defineConfig({
  compatibilityDate: '2026-12-05',
  serverEntry: '../dist/server/index.js',
  publicAssets: [
    { dir: '../dist/client', baseURL: '/', maxAge: 0 },
    { dir: '../dist/client/assets', baseURL: '/assets', maxAge: 60 * 60 * 24 * 365 }
  ],
  output: {
    dir: isVercel ? '../.vercel/output' : '../.output'
  }
});
