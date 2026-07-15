# Task 4 Report: Desensitized case studies and public product link

## Status

Implemented the approved bilingual case-study section on `feat/build-site`.

## Scope delivered

- Replaced the empty `#work` shell with `CaseStudies`, driven entirely by `content.work`.
- Added a reusable semantic `CaseStudyCard` with headings, paragraphs, definition-list details, and tag lists.
- Kept the company case text-only and desensitized; it has no image, preview motif, or external link.
- Added a CSS-only product-preview motif to the personal case.
- Linked the personal case exactly to `https://material.minlya.com` with `target="_blank"` and `rel="noreferrer"`.
- Removed only the brief's legacy project/query files: `ProjectCard`, `Projects`, example project JSON, project type, project service/hook, and their tests.
- Left capabilities, experience, contact, social data, dependency cleanup, and unrelated legacy components for their later tasks.

## TDD evidence

### RED

Command:

```text
npm test -- --run src/App.test.tsx
```

Result: expected failure, 1 failed / 2 passed. The new test failed because the heading `AI 创意内容生产与信息流运营平台` did not exist in the empty `#work` shell.

### GREEN

Command:

```text
npm test -- --run src/App.test.tsx
```

Result: 1 test file passed; 3 tests passed.

The focused integration test verifies both approved case titles, the exact public product URL, new-tab behavior, `noreferrer`, and absence of the phone text, old Gmail address, `下载简历`, and `Download Resume`.

## Verification

- `npm test`: PASS, 3 files / 10 tests.
- `npm run build`: PASS, TypeScript and Vite production build completed.
- `git diff --check`: PASS.
- `npm run lint`: FAILS on two pre-existing out-of-scope findings:
  - `src/i18n/LanguageContext.tsx:42` — `react-refresh/only-export-components`
  - `src/sections/About.tsx:7` — conditional hook call

No lint finding points to a Task 4 file.

## Self-review

- Requirements: both cases consume the approved typed bilingual content; only the personal case receives a URL.
- Privacy: no company screenshot, customer data, internal URL, or sensitive configuration was added.
- Semantics/accessibility: the section has an accessible heading relationship; cards use `article`, `h3`, `dl`/`dt`/`dd`, `ul`/`li`, and a keyboard-focusable anchor. Decorative preview markup is `aria-hidden`.
- Responsive layout: the two-column grid becomes one column at 720px; card widths use `minmax(0, 1fr)` and existing page overflow protections remain unchanged.
- Scope: remaining React Query dependency and old social data are intentionally retained for later dependency/contact cleanup tasks.

## Files

Created:

- `src/components/CaseStudyCard.tsx`
- `src/sections/CaseStudies.tsx`

Modified:

- `src/App.tsx`
- `src/App.test.tsx`
- `src/styles/index.css`

Deleted:

- `src/components/ProjectCard.tsx`
- `src/sections/Projects.tsx`
- `src/data/projects.json`
- `src/hooks/useProjects.ts`
- `src/hooks/useProjects.test.tsx`
- `src/services/projectsService.ts`
- `src/services/projectsService.test.ts`
- `src/types/project.ts`
