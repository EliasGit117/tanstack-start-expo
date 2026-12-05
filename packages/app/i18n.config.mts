import path from 'node:path';
import type { CompilerOptions } from '@inlang/paraglide-js';

// Single source of truth for the Paraglide compiler options.
//
// Two things compile the messages into `src/paraglide`: the bundler plugin in
// `apps/web/rsbuild.config.ts` and the `i18n:compile` script. Both must use
// the same options, otherwise whichever ran last decides the generated
// runtime (cookie name, locale strategy) for every app.
export const paraglideOptions: CompilerOptions = {
  project: path.join(import.meta.dirname, 'project.inlang'),
  outdir: path.join(import.meta.dirname, 'src/paraglide'),
  strategy: ['cookie', 'preferredLanguage', 'url', 'baseLocale'],
  cookieName: 'lang',
  // The bundler plugin passes `isServer: undefined` unless told otherwise,
  // while the plain compiler defaults to this expression. Set it explicitly
  // so both produce the same runtime.
  isServer: "typeof window === 'undefined'",
  // The README embeds the project path as the caller passed it, which makes
  // the output differ between callers and machines.
  emitReadme: false,
  // The output directory is ignored from the root .gitignore instead. A
  // generated .gitignore inside it would count as a Turborepo task input and
  // flip the cache key depending on whether the messages were compiled yet.
  emitGitIgnore: false
};
