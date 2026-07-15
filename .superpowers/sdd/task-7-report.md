# Task 7 Report: Responsive, accessibility, and final visual verification

## Status

Complete.

## Scope implemented

- Added full bilingual integration coverage for Hero, navigation, case CTA, capabilities, experience, and contact copy.
- Verified and asserted `aria-pressed` state in both directions on the language controls.
- Kept the document language synchronized with the selected locale (`zh-CN` / `en`).
- Kept all five 375px navigation links on one row in both languages while preserving 44px minimum touch targets.
- Removed the redundant, fixed-English navigation `aria-label`; the page has a single unambiguous `nav` landmark.
- Added link-attribute privacy coverage that rejects empty and `#` placeholders, `javascript:`, `tel:`, social-platform/example targets, resume/CV/download targets, and the `download` attribute.
- Restricted external product links to the approved `https://material.minlya.com` target and required `noopener noreferrer`.
- Removed Google Fonts preconnect/stylesheet tags so the production page has no remote scripts, stylesheets, images, or font dependencies.

## TDD evidence

### Link privacy RED

Command:

```text
npm test -- --run src/App.test.tsx
```

After correcting the test to inspect raw `href` attributes rather than DOM-resolved URLs, the test failed for the intended reason:

```text
Tests       1 failed | 7 passed (8)
Expected rel to contain "noopener"
Received rel="noreferrer"
```

Minimal fix: changed the approved product link to `rel="noopener noreferrer"`.

### Network and document-language RED

The same focused command then produced two expected failures:

```text
Tests       2 failed | 7 passed (9)
Expected <html> lang="en"; received no runtime lang update
Expected index.html not to contain remote subresources; Google Fonts links matched
```

Minimal fixes: synchronized `<html lang>` in `LanguageProvider` and removed the three Google Fonts tags from `index.html`.

### GREEN

```text
Test Files  1 passed (1)
Tests       9 passed (9)
```

## Production browser QA

The in-app browser runtime was not callable in this session. The production preview was instead tested with the locally installed Playwright package and real headless Chromium after `npm run build` and `npm run preview -- --host 127.0.0.1 --port 4173`.

### Four viewport widths

At 375, 768, 1024, and 1440 pixels, both Chinese and English layouts were loaded and measured:

- `documentElement.scrollWidth === innerWidth` at every width.
- No clipped controls and no text element with horizontal clipping.
- Every anchor and button measured at least 44px in both dimensions.
- All five navigation links stayed on one row.
- English set `<html lang="en">`; Chinese set `<html lang="zh-CN">`.
- Full-page screenshots for all four widths were inspected manually; navigation, ambient shapes, case details, cards, timeline, and contact content had no visible overlap or clipping.

### 375px review correction

The initial QA script only calculated `navRows` for Chinese and incorrectly generalized that result to English. Independent review correctly identified that `Contact` wrapped in the original 375px English screenshot. The final fix explicitly prevents wrapping and uses mobile-only `min-width: 44px`, 4px horizontal link padding, and zero link gap.

The corrected Chromium run measured Chinese and English separately:

- Chinese: one row; every navigation link exactly 44x44px.
- English: one row; link widths 48.125, 44, 88.5, 83.875, and 62.297px; every link 44px high.
- Both languages: `scrollWidth === innerWidth === 375`, no clipped controls, and no undersized anchor or button.
- Navigation `aria-label` was absent in both languages.

The corrected screenshots were inspected manually at:

```text
/tmp/task7-375-zh-fixed.png
/tmp/task7-375-en-fixed.png
```

Reproducible screenshots were generated outside the repository at:

```text
/tmp/task7-768-en.png
/tmp/task7-1024-en.png
/tmp/task7-1440-en.png
```

### Failure and preference modes

- Reduced motion: media query matched, computed page scroll behavior was `auto`, Hero remained visible, no canvas existed, and `document.getAnimations()` returned zero.
- Blocked local storage: forced `Storage.getItem` and `setItem` to throw under an `en-US` browser locale; the Chinese Hero and pressed Chinese button rendered.
- Slow network: added 100ms delay to each local resource; the first settled frame kept the Hero visible and both `html` and `body` at `rgb(247, 250, 255)`, with no canvas/black frame.
- Network independence: after removing Google Fonts, Chromium recorded zero external requests during the production-page load.

## Final verification evidence

```text
npm test
Test Files  3 passed (3)
Tests       18 passed (18)

npm run lint
Exit code   0

npx tsc --noEmit
Exit code   0

npm run build
29 modules transformed
dist/index.html                  0.94 kB | gzip 0.56 kB
dist/assets/index-CoCtETPJ.css 28.86 kB | gzip 6.69 kB
dist/assets/index-zDVK14vD.js 204.90 kB | gzip 65.34 kB
Exit code   0

git diff --check
Exit code   0
```

## Self-review

- Privacy assertions inspect link targets and attributes, rather than relying only on visible-page text.
- The only allowed remote navigation target is the approved public product. The only contact targets remain the approved `mailto:17611768486@163.com` links.
- Runtime language metadata now matches the visible bilingual content for assistive technologies.
- Removing the unused remote font request preserves the existing system-font stack and eliminates a failure-mode dependency without changing the approved visual hierarchy.
- Changes are limited to final QA coverage and defects discovered by that coverage; no unrelated refactor or dependency change was made.

## Files changed

- `index.html`
- `src/App.test.tsx`
- `src/components/CaseStudyCard.tsx`
- `src/components/Navbar.tsx`
- `src/i18n/LanguageProvider.tsx`
- `src/styles/index.css`
- `.superpowers/sdd/task-7-report.md`
