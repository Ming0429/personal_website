# Task 6 Report: Remove the 3D/query stacks and finalize metadata

## Status

Complete on `feat/build-site`.

## Implemented changes

- Removed the direct runtime dependencies `@react-three/drei`, `@react-three/fiber`, `@react-three/postprocessing`, `@tanstack/react-query`, and `three` from `package.json` and regenerated `package-lock.json` through the specified `npm uninstall` command.
- Deleted `src/three/GlassGeometry.tsx`, `src/three/HeroScene.tsx`, the resulting empty `src/three` directory, and `src/assets/hero.png`.
- Updated `index.html` with `lang="zh-CN"`, the exact recruiter-facing title, a recruiter-focused description, and matching Open Graph title/description without phone or resume data.
- Rewrote `README.md` to describe the bilingual recruiter portfolio, glacier-glass design, CSS-only ambient background, exact test/lint/typecheck/build commands, and existing static Nginx deployment flow.
- Split the language context hook/context from `LanguageProvider.tsx`, preserving the `LanguageProvider` and `useLanguage` interfaces while satisfying `react-refresh/only-export-components` across the full repository lint run.

## Verification

| Check | Result |
| --- | --- |
| `npm test` | PASS — 3 files, 13 tests |
| `npm run lint` | PASS — ESLint exit 0 |
| `npx tsc --noEmit` | PASS — exit 0 |
| `npm run build` | PASS — Vite 8.0.16, 29 modules transformed |
| Build chunk scan | PASS — only `dist/assets/index-CuWbgNMh.js`; no `HeroScene-*.js` |
| Obsolete import/symbol scan | PASS — no `@react-three`, React Query, `three`, `HeroScene`, `GlassGeometry`, `useProjects`, or `projectsService` matches in source/manifests/README |
| Removed dependency tree | PASS — `npm ls @react-three/drei @react-three/fiber @react-three/postprocessing @tanstack/react-query three --all` reports `(empty)` |
| Deleted path scan | PASS — no `src/three` directory and no `src/assets/hero.png` |
| Metadata privacy scan | PASS — no phone, resume, or Chinese phone/resume wording in `index.html` |
| `git diff --check` | PASS |

## Self-review

- Scope matches the Task 6 brief. The only additional source change is the focused LanguageContext/LanguageProvider split required for the mandated repository-wide lint gate.
- Existing language-provider behavior and tests are preserved; only import locations changed for the provider component.
- The runtime dependency graph contains none of the five removed packages. The pre-existing `@types/three` development-only declaration package remains because it was not included in the brief's exact uninstall list and does not install the `three` runtime package.
- Metadata contains no phone number, resume link, or resume payload.
- README no longer claims 3D, React Query, or the removed projects service as active features.

## Documentation limitation

Context7 was not called because the task context states its quota is exhausted. No external API behavior was needed; dependency cleanup was verified against installed package metadata and local project commands.

## Concerns

None blocking. `@types/three` is now likely removable in a separately authorized dependency cleanup, but was intentionally left untouched to preserve the exact dependency-removal scope.
