# Backlog

Open items left after the Vite → Rsbuild migration of `apps/web` (branch `spike/rsbuild`, 2026-12-05).

## Blocked

- [ ] **Verify the Expo app in the iOS Simulator.** No iOS runtime is installed in Xcode 27.2 (`xcrun simctl list runtimes` is empty). `xcodebuild -downloadPlatform iOS` exited with code 70 before the download started; retry it, or install via Xcode → Settings → Components. Only the JS bundle was checked so far (`expo export --platform ios` succeeds).

## Migration follow-ups

- [ ] **Check HMR** by editing a shared screen in `packages/app` while `rsbuild dev` runs.
- [ ] **Pick one production server and delete the other.**
  - `bun run start` — `srvx` serves `dist/server/index.js` plus `dist/client`. One build step.
  - `bun run web:build:nitro`, then `start:nitro` in `apps/web` — standalone Nitro wraps the Rsbuild output (`apps/web/nitro.config.ts`). Needed only for Nitro presets or features.
- [ ] **Vercel deploys through the Nitro `vercel` preset.** The repo has no Vercel-specific code or `vercel.json`. The build command lives in the Vercel project settings: `bun run build && bun run build:nitro`, Framework Preset `Other`, Root Directory `apps/web`. Nitro detects Vercel and writes `apps/web/.vercel/output`. Without the Nitro step Vercel finds nothing to serve and answers 404. Dropping Nitro means replacing this step first.
- [ ] **If Nitro stays:**
  - The production server is forced into a single file (`asyncChunks: false` in `rsbuild.config.ts`) because Nitro cannot trace Rspack's async chunks. Revisit if cold start matters.
  - Only the default Node preset was tested. `bun`, `cloudflare`, `aws-lambda` are unverified.
  - Nitro's bundler prints `INVALID_ANNOTATION` warnings for `/* @__PURE__ */` comments in the Rsbuild output. Harmless; silence them.
  - `rsbuild dev` runs without Nitro, so `routeRules`, storage and tasks would not work in dev.
- [ ] **Try real RSC** (`tanstackStart({ rsc: { enabled: true } })`). `src/routes/rsc.tsx` only tests a server function despite its name.
- [ ] **Paraglide recompiles 2–3 times on dev start**, triggered by `project.inlang/project_id` changes. Noisy, not harmful.

## Bugs

- [ ] **Dark mode is partly broken on Android.** With the device in dark mode: cards are dark on a light background, the "Users" heading is white on light, and the "Details →" links are nearly invisible. Not caused by the migration; likely a leftover from removing the theme provider in `feature/rnr`.
- [ ] **`TanStackDevtools` renders in the production build.** It is mounted unconditionally in `apps/web/src/routes/__root.tsx`.

## Testing

- [ ] **No test runner.** `vitest` was removed with Vite, and the repo had no test files. Adopt Rstest (`@rstest/core`, `@rstest/adapter-rsbuild`) or another runner, add `test` scripts, and register a `test` task in `turbo.json` (`"dependsOn": ["transit"]`).

## Turborepo

- [ ] **Add `lint` once a linter exists.** Register it in `turbo.json` like `check-types` (`"dependsOn": ["transit"]`).
- [ ] **Remote cache / CI.** Nothing runs in CI yet. When it does: `turbo run build check-types`, with Remote Caching if build minutes matter.
- [ ] **Expo scripts bypass turbo** (`expo:start`, `expo:ios`, `expo:android` call the Expo CLI directly). Metro cannot be cached, and the CLI is interactive.
- [ ] **Do not use `devEngines.packageManager`.** It makes `npx` fail with `EBADDEVENGINES` in this repo (`npx expo ...`). The legacy `packageManager` field is used instead.
- [ ] **Paraglide compile downloads inlang plugins from a CDN (`@latest`)** on a cold cache, so `i18n:compile` is not fully hermetic. Pin the plugin versions in `project.inlang/settings.json`.

## Dependencies and TypeScript

- [ ] **Do not add an `exports` map to `@repo/app`.** Its sources sit at the package root so that `@repo/app/features/home/screen` resolves by plain file lookup in TypeScript, Rspack and Metro, including `.web.tsx` and `index` files. TypeScript does not resolve an extensionless wildcard target such as `"./*": "./src/*"`.
- [ ] **`expo-image`** has no imports but is listed in `plugins` in `apps/mobile/app.json`. Remove both or neither.
- [ ] **Expo may not understand `catalog:` versions** in `expo install --check` / `expo-doctor`. Bundling works; the version check itself was not run.

## Cleanup

- [ ] `apps/web/tsr.config.json` — the `generate-routes` script and `@tanstack/router-cli` are gone; the Rsbuild plugin generates the route tree.
- [ ] `apps/web/.cta.json` — leftover from the TanStack Start scaffold.
- [ ] `README.md` — still the unmodified TanStack Start template (mentions Vite and Vitest). Rewrite for the monorepo.

## Environment notes

- The Pixel_9a emulator has Expo Go 58.0.5; this project is on SDK 56 and needs 56.0.4. `expo start --android` will offer to downgrade. Both APKs are cached in `~/.expo/android-apk-cache`.
