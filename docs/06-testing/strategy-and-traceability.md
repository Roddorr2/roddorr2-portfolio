# Testing Strategy & Traceability Matrix (`v0.1.0`)

## 1. Quality Gates & Testing Pyramid

Because the site is 100% static with no complex client-side state, testing focuses on **static verification + real browser E2E + automated accessibility + performance budgets** rather than artificial unit tests:

1. **Static Analysis (fast feedback on every commit & PR):**
   - `npm run lint` — ESLint (`@eslint/js`, `typescript-eslint`, `eslint-plugin-astro`), zero errors.
   - `npm run format:check` — Prettier with Astro & Tailwind plugins.
   - `npm run check` — `astro check` strict TypeScript & template diagnostics, zero errors.
   - Content Collection Zod schema validation during `npm run build`.
2. **End-to-End Smoke & Functional Tests (`tests/e2e/portfolio.spec.ts`):**
   - Runs Playwright (Chromium) against the production build served via `astro preview`.
   - Verifies every MVP route loads (`200`), renders expected headings/links, navigates cleanly across header/project links, responds `200` + `application/pdf` on `/cv.pdf`, has zero horizontal overflow at `320px`, and emits zero console/page errors.
3. **Automated Accessibility Audits (`tests/e2e/a11y.spec.ts`):**
   - Runs `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`) on every MVP route.
   - Fails the build on any `serious` or `critical` violation.
4. **Performance, SEO & Best Practices (`lighthouserc.json`):**
   - Runs `@lhci/cli` (`numberOfRuns: 3`, median) against the built static site.
   - Fails CI if any audited route scores `< 95` in Performance, Accessibility, Best Practices, or SEO.

> **Vitest policy:** Not added in `v0.1.0` because there is no non-trivial pure business logic requiring unit tests. If formatting/filtering or i18n helper logic grows in `M6`, Vitest will be introduced with justified coverage.

## 2. Traceability Matrix (`FR / NFR → US → Test → Status`)

| Req ID   | User Story | Verification / Test File                                                          | Branch / Commit                               | Status  |
| -------- | ---------- | --------------------------------------------------------------------------------- | --------------------------------------------- | ------- |
| `FR-01`  | `US-01`    | `tests/e2e/portfolio.spec.ts` (Home CTAs & positioning)                           | `feat/layout-mvp-pages`, `test/e2e-a11y`      | Planned |
| `FR-02`  | `US-02`    | `tests/e2e/portfolio.spec.ts` (Projects index + Credit Scoring line)              | `feat/layout-mvp-pages`, `test/e2e-a11y`      | Planned |
| `FR-03`  | `US-03`    | `tests/e2e/portfolio.spec.ts` (4 MDX case studies + 6 sections) + Zod build check | `feat/case-studies`, `test/e2e-a11y`          | Planned |
| `FR-04`  | `US-04`    | `tests/e2e/portfolio.spec.ts` (`/cv.pdf` HTTP 200 + `application/pdf`)            | `feat/layout-mvp-pages`, `test/e2e-a11y`      | Planned |
| `FR-05`  | `US-05`    | `tests/e2e/portfolio.spec.ts` (`/sobre-mi` smoke & headings)                      | `feat/layout-mvp-pages`, `test/e2e-a11y`      | Planned |
| `FR-06`  | `US-06`    | `tests/e2e/portfolio.spec.ts` (`/contacto` mailto/GitHub/LinkedIn + `rel`)        | `feat/layout-mvp-pages`, `test/e2e-a11y`      | Planned |
| `FR-07`  | `US-07`    | `tests/e2e/portfolio.spec.ts` (nav links, landmarks) & `tests/e2e/a11y.spec.ts`   | `feat/layout-mvp-pages`, `test/e2e-a11y`      | Planned |
| `FR-08`  | `US-08`    | `tests/e2e/portfolio.spec.ts` (meta/OG/robots/sitemap) & `lighthouserc.json`      | `feat/layout-mvp-pages`, `perf/lighthouse-ci` | Planned |
| `NFR-01` | `US-08`    | `lighthouserc.json` (`>= 95` all 4 categories)                                    | `perf/lighthouse-ci`                          | Planned |
| `NFR-02` | `US-07`    | `tests/e2e/a11y.spec.ts` (axe-core WCAG 2.1 AA, 0 serious/critical)               | `test/e2e-a11y`                               | Planned |
| `NFR-03` | `US-08`    | `lighthouserc.json` (`cumulative-layout-shift` assertion)                         | `perf/lighthouse-ci`                          | Planned |
| `NFR-04` | `US-01`    | `tests/e2e/portfolio.spec.ts` (320px viewport no horizontal overflow)             | `test/e2e-a11y`                               | Planned |
| `NFR-05` | `US-03`    | `tests/e2e/portfolio.spec.ts` (zero `console.error` / `pageerror`)                | `test/e2e-a11y`                               | Planned |
| `NFR-06` | —          | `.github/workflows/ci.yml` (`lint`, `format:check`, `check`, `build`)             | `chore/scaffold-tooling-ci`                   | Active  |
