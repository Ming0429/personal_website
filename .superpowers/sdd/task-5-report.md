# Task 5 Report: Capabilities, experience, and email-only contact

## Status

Complete.

## Scope implemented

- Replaced the empty `#capabilities` shell with four semantic capability articles sourced from `content.capabilities`.
- Rendered each capability group's approved description and technology list without levels, percentages, or progress bars.
- Replaced the empty `#experience` shell with a concise two-entry timeline sourced from `content.experience`.
- Rendered the current role, work period, approved role summary, education, and education period without duplicating case-study details.
- Rebuilt Contact from `content.contact` with one contact-section action pointing to `mailto:17611768486@163.com`.
- Wired Capabilities, Experience, and Contact into `App` in navigation order.
- Removed the superseded About section, skill-level data, social placeholder data, and GlassCard component.
- Added responsive styling for the capability grid, experience timeline, and recruiter contact surface.
- Did not modify package dependencies, runtime metadata, or deployment metadata.

## TDD evidence

### RED

Command:

```text
npm test -- --run src/App.test.tsx
```

Result:

```text
Test Files  1 failed (1)
Tests       3 failed | 3 passed (6)
```

Expected failures:

1. Capability headings were absent because `#capabilities` was still an empty shell.
2. Current role and education headings were absent because `#experience` was still an empty shell.
3. The approved `发送邮件` contact action was absent because `#contact` was still an empty shell.

### GREEN

Command:

```text
npm test -- --run src/App.test.tsx
```

Result:

```text
Test Files  1 passed (1)
Tests       6 passed (6)
```

The focused assertions cover all four capability headings, absence of a progressbar role, the current role, education, the approved email target, and absence of phone/email text, old email, or resume actions.

## Verification evidence

### Full test suite

Command:

```text
npm test
```

Result:

```text
Test Files  3 passed (3)
Tests       13 passed (13)
Exit code   0
```

### Targeted lint

Command:

```text
npx eslint src/App.tsx src/App.test.tsx src/sections/Capabilities.tsx src/sections/Experience.tsx src/sections/Contact.tsx
```

Result: exit code 0 with no findings.

### Production build

Command:

```text
npm run build
```

Result:

```text
tsc -b && vite build
28 modules transformed
dist/index.html                  0.73 kB | gzip: 0.40 kB
dist/assets/index-DQ53ML-h.css  28.80 kB | gzip: 6.67 kB
dist/assets/index-Bq9lxpxx.js  204.81 kB | gzip: 65.28 kB
Built in 99ms
Exit code 0
```

### Diff and privacy checks

- `git diff --check`: clean.
- Production `mailto:` audit: only `src/sections/Hero.tsx` and `src/sections/Contact.tsx`, both using `mailto:17611768486@163.com`.
- No production matches for the old email, phone links, resume actions, social placeholders, progressbar roles, or superseded data imports.
- No diff in `package.json`, `package-lock.json`, `.nvmrc`, or `index.html`.

## Self-review

- Requirements: all briefed content is sourced from the typed bilingual content object; no copy was invented.
- Semantics: capability groups and both timeline entries are articles; section headings label their regions; periods use `time` elements; technology collections use lists.
- Privacy: the email address is not rendered as visible text, and every production `mailto:` target uses the single approved address.
- Scope: dependency and metadata work remains untouched for Task 6.
- Responsive behavior: the capability grid collapses to one column at the existing mobile breakpoint, while the timeline and contact surface retain the shared section width.
- No unresolved concerns found.

## Files changed

- `src/App.tsx`
- `src/App.test.tsx`
- `src/sections/Capabilities.tsx` (new)
- `src/sections/Experience.tsx` (new)
- `src/sections/Contact.tsx`
- `src/styles/index.css`
- `src/sections/About.tsx` (deleted)
- `src/data/skills.ts` (deleted)
- `src/data/socials.ts` (deleted)
- `src/components/GlassCard.tsx` (deleted)
- `.superpowers/sdd/task-5-report.md` (new)
