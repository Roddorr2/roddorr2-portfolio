# roddorr-portfolio

[![CI](https://github.com/Roddorr2/roddorr2-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Roddorr2/roddorr2-portfolio/actions/workflows/ci.yml)
[![Lighthouse CI](<https://img.shields.io/badge/Lighthouse%20CI-100%20%7C%20100%20%7C%20100%20%7C%20100%20(gate%20%E2%89%A595)-16a34a>)](#quality-gates)
[![License: MIT](https://img.shields.io/badge/License-MIT-1d4ed8.svg)](./LICENSE)

Personal software engineering portfolio (**Roddorr2**): fast, accessible static site showcasing 4 engineering case studies, experience timeline, downloadable CV, and automated quality gates in CI.

## Stack

- **Astro 7** (static SSG, zero framework hydration) + **TypeScript (`strict`)** + **Tailwind CSS v4**
- **MDX Content Collections** with Zod schema validation (`src/content.config.ts`)
- **Playwright** (Desktop Chrome, Mobile Chrome, Mobile WebKit) + **`@axe-core/playwright`** (WCAG 2.1 AA) + **Lighthouse CI**
- **ESLint**, **Prettier**, **`astro check`**, **Husky**, **lint-staged**, **commitlint**
- **Cloudflare Pages** (static `dist/` output + PR previews)

## Quick Start

Requires **Node.js `>= 22.23.4`** (`.nvmrc` pins `24`).

```bash
cp .env.example .env
# Fill in your local PUBLIC_* links (never committed)
npm ci
npm run dev
```

## Scripts

| Command                | Purpose                                             |
| ---------------------- | --------------------------------------------------- |
| `npm run dev`          | Local Astro dev server                              |
| `npm run build`        | Static production build into `dist/`                |
| `npm run check`        | Astro & TypeScript strict typecheck                 |
| `npm run lint`         | ESLint across JS/TS/Astro                           |
| `npm run format:check` | Verify Prettier formatting                          |
| `npm run test:e2e`     | Playwright E2E, a11y, responsive & motion suite     |
| `npm run lhci`         | Lighthouse CI mobile audit (`>= 95` all categories) |

## Quality Gates

Enforced on every push and pull request in [.github/workflows/ci.yml](./.github/workflows/ci.yml):

1. **Static checks & build:** ESLint (`0` warnings), Prettier, `astro check`, and `astro build`.
2. **Playwright & axe-core:** Core routes, email privacy (no raw email in static HTML), positioning guardrails, 320px reflow, 44px mobile touch targets, `prefers-reduced-motion`, and zero WCAG 2.1 AA violations across light and dark themes.
3. **Lighthouse CI (mobile):** Performance, Accessibility, Best Practices, and SEO `>= 95` (`CLS <= 0.01`, `LCP <= 2500ms`).

## Documentation

- [Functional Requirements (FR)](./docs/functional-requirements.md)
- [Non-Functional Requirements (NFR)](./docs/non-functional-requirements.md)
- [User Stories & Acceptance Criteria (Gherkin)](./docs/user-stories.md)
- [Test Cases & Traceability Matrix](./docs/test-cases.md)
- [Architecture & Technical Choices](./docs/architecture.md)
- [Design, Copy & Quality Decisions](./docs/decisions.md)
- [Deployment & Release Notes](./docs/deploy.md)
- [Changelog](./CHANGELOG.md)
