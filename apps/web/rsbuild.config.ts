import path from 'node:path';
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { tanstackStart } from '@tanstack/react-start/plugin/rsbuild';
import { paraglideRspackPlugin } from '@inlang/paraglide-js';


const workspaceRoot = path.resolve(__dirname, '../..');
const appSrc = path.resolve(workspaceRoot, 'packages/app/src');
const navigationSrc = path.resolve(workspaceRoot, 'packages/navigation/src');

// Packages shipped as untranspiled JSX / Flow / modern syntax that must go
// through SWC (the equivalent of Next's `transpilePackages`).
const transpiledPackages = /[\\/]node_modules[\\/](react-native|@react-native|expo|@expo|@rn-primitives|nativewind|react-native-css-interop|lucide-react-native)/;

export default defineConfig({
  server: {
    port: Number(process.env.PORT) || 5173
  },
  resolve: {
    alias: {
      'react-native$': 'react-native-web',
      '@app$': path.join(appSrc, 'index.ts'),
      '@app': appSrc,
      '@navigation$': path.join(navigationSrc, 'index.ts')
    },
    // `.web.*` first so packages with web builds (and our own `.web.tsx`
    // files) win over the native implementation.
    extensions: [
      '.web.tsx', '.web.ts', '.web.jsx', '.web.js',
      '.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'
    ],
    dedupe: ['react', 'react-dom']
  },
  source: {
    include: [transpiledPackages, appSrc, navigationSrc],
    define: {
      __DEV__: JSON.stringify(process.env.NODE_ENV !== 'production')
    }
  },
  plugins: [
    pluginReact({
      swcReactOptions: { importSource: 'nativewind' },
      reactCompiler: true
    }),
    tanstackStart()
  ],
  tools: {
    rspack: (config, { target, isProd, appendPlugins }) => {
      appendPlugins(
        paraglideRspackPlugin({
          project: '../../packages/app/project.inlang',
          outdir: '../../packages/app/src/paraglide',
          strategy: ['cookie', 'preferredLanguage', 'url', 'baseLocale'],
          cookieName: 'lang'
        })
      );

      // Emit the production server as a single file. Rspack loads async
      // chunks through its own runtime (`import('./' + id + '.js')`), which
      // Nitro's bundler cannot trace, so the chunks never reach `.output`.
      if (target === 'node' && isProd)
        config.output = { ...config.output, asyncChunks: false };
    }
  }
});
