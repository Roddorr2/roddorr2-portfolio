# roddorr-portfolio

<!-- TODO(content): Replace `TODO-content-github` in the CI badge URL with your GitHub username once the repository is pushed. -->

[![CI](https://github.com/TODO-content-github/roddorr-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/TODO-content-github/roddorr-portfolio/actions/workflows/ci.yml)
[![Lighthouse CI Gate](<https://img.shields.io/badge/Lighthouse%20CI-100%20%7C%20100%20%7C%20100%20%7C%20100%20(gate%20%E2%89%A595)-16a34a>)](#quality-gates)
[![License: MIT](https://img.shields.io/badge/License-MIT-1d4ed8.svg)](./LICENSE)

Personal software engineering portfolio built as a flagship **Web Development & QA Automation (SDET)** project. Designed in two layers:

1. **Recruiter layer (60–90s scan):** Clear positioning, 4 structured case studies, downloadable static CV PDF, and frictionless contact links.
2. **Tech Lead / QA layer (5–10m audit):** Strict TypeScript, Zod-validated MDX Content Collections, documented SDLC + ADRs, Playwright E2E, `@axe-core/playwright` (WCAG 2.1 AA), and Lighthouse CI (`>= 95` enforced in GitHub Actions).

## Tech Stack

- **Framework:** Astro 7 (static output, zero client-side JS by default) + TypeScript (`strict`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with high-contrast editorial tokens
- **Content:** MDX via Astro Content Collections (`src/content.config.ts`, Zod v4)
- **Testing & Quality:** Playwright, `@axe-core/playwright`, Lighthouse CI (`@lhci/cli`), ESLint 10, Prettier, `astro check`, Husky, `lint-staged`, `commitlint`
- **Hosting:** Cloudflare Pages (`dist/`, automatic PR previews — see [ADR-005](./docs/04-architecture/adr/ADR-005-cloudflare-pages-over-vercel.md))

## Prerequisites & Local Setup

- **Node.js `>= 22.23.4`** (`.nvmrc` pins `24`; required by Astro 7)
- **npm `>= 9.6.5`**

```bash
cp .env.example .env
# Edit .env with your local profile/contact links (never committed)
npm ci
npx playwright install chromium
npm run dev
```

## Available Scripts

| Script                 | Description                                                                                          |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| `npm run dev`          | Start local Astro development server                                                                 |
| `npm run build`        | Generate production static site in `dist/` + `sitemap-index.xml`                                     |
| `npm run preview`      | Preview the built static site locally                                                                |
| `npm run check`        | Run `astro check` strict TypeScript & template diagnostics                                           |
| `npm run lint`         | Run ESLint across JS/TS/Astro files                                                                  |
| `npm run format`       | Format repository with Prettier (Astro & Tailwind plugins)                                           |
| `npm run format:check` | Verify formatting without modifying files                                                            |
| `npm run test:e2e`     | Run Chromium E2E, mobile/desktop axe WCAG 2.1 AA, and 9-breakpoint reflow tests                      |
| `npm run test:matrix`  | Run full 8-device matrix across Chromium, Firefox, and WebKit (131 tests)                            |
| `npm run test:visual`  | Run Playwright `toHaveScreenshot()` visual regression checks (`375px`, `768px`, `1280px`)            |
| `npm run lhci`         | Run Lighthouse CI in **Mobile** mode (primary, `>= 95` all categories, `CLS <= 0.01`, `LCP <= 2.5s`) |
| `npm run lhci:desktop` | Run Lighthouse CI in **Desktop** mode (secondary, same thresholds)                                   |

## Architecture Summary

- **100% static SSG** with **no backend** ([ADR-002](./docs/04-architecture/adr/ADR-002-no-backend-static-only.md)): contact uses direct `mailto:`, GitHub, and LinkedIn links; CV is served statically from `public/cv.pdf`.
- **Spanish-first (`lang="es"`)**, bilingual-ready via centralized metadata in `src/config/site.ts` and `BaseLayout.astro` `lang` prop (English `/en/` scheduled for `M6`).
- **Typed MDX case studies** under `src/content/projects/` following the 6-part engineering template (`Problema → Mi rol → Decisiones técnicas clave → Resultados y evidencia → Qué aprendí → Enlaces`).

## Quality Gates

Every push and pull request to `main` runs `.github/workflows/ci.yml`:

1. **Static verification & build:** `npm run lint`, `npm run format:check`, `npm run check`, `npm run build`.
2. **Playwright 8-device matrix & axe-core (`131` tests):** Chromium, Firefox, WebKit, iPhone SE, iPhone 15 Pro Max, Pixel 7, iPad portrait & landscape — zero horizontal overflow across `320..1920`, 200% font-size reflow, `>= 44×44` mobile touch targets, and `0` WCAG 2.1 AA + `best-practice` violations at mobile & desktop in both Light & Dark themes.
3. **Visual regression (`9` baselines):** `toHaveScreenshot()` across Home, Projects, and StockPulse at `375px`, `768px`, and `1280px`.
4. **Lighthouse CI (Mobile primary + Desktop secondary — `30` runs across 5 routes):** Enforces `>= 95` across Performance, Accessibility, Best Practices, SEO, `CLS <= 0.01`, `LCP <= 2.5s`, `TBT <= 200ms`. Current verified baseline: **100 / 100 / 100 / 100** in both Mobile and Desktop.

## SDLC Documentation

- [Vision & Scope](./docs/01-vision/vision-and-scope.md)
- [Requirements (FR / NFR)](./docs/02-requirements/requirements.md) & [Gherkin User Stories](./docs/02-requirements/user-stories.md)
- [Roadmap, Milestones, DoR & DoD](./docs/03-planning/roadmap-and-governance.md)
- [Architecture Overview](./docs/04-architecture/overview.md) & ADRs ([001](./docs/04-architecture/adr/ADR-001-astro-over-nextjs.md) · [002](./docs/04-architecture/adr/ADR-002-no-backend-static-only.md) · [003](./docs/04-architecture/adr/ADR-003-mdx-content-collections.md) · [004](./docs/04-architecture/adr/ADR-004-tailwind-css.md) · [005](./docs/04-architecture/adr/ADR-005-cloudflare-pages-over-vercel.md))
- [Design System, Components & Wireframes](./docs/05-design/design-system.md) & [UX / HCI Rationale](./docs/05-design/ux-rationale.md)
- [Testing Strategy, Device Matrix & Traceability](./docs/06-testing/strategy-and-traceability.md), [Manual Responsive Checklist](./docs/06-testing/responsive-checklist.md) & [Usability Report](./docs/06-testing/usability-report.md)
- [Release & Cloudflare Pages Deploy Guide](./docs/07-release/release-and-deploy.md)
- [Retrospective (`v0.1.0`)](./docs/08-retrospective/v0.1.0-retro.md)

## License

MIT — see [LICENSE](./LICENSE).
