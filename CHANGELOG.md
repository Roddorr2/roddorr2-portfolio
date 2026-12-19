# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial project scaffold, quality tooling (ESLint, Prettier, Husky, lint-staged, commitlint), and CI workflow skeleton.
- Complete SDLC documentation under `docs/` (vision & scope, FR/NFR, Gherkin user stories, roadmap/DoR/DoD, architecture overview, ADR-001 to ADR-005, design system, test strategy/traceability matrix, release notes, and retrospective log).
- Base layout (`lang="es"`), editorial design tokens, responsive header/footer, SEO/Open Graph metadata, favicon, `robots.txt`, static placeholder `/cv.pdf`, Content Collections schema, and MVP routes (`/`, `/proyectos`, `/proyectos/[slug]`, `/sobre-mi`, `/contacto`, `/404`).
- Four MDX project case studies (`stockpulse`, `folium`, `dental-caries-app`, `dsp-audio-engine`) validated by strict Zod schema and structured under the 6-part engineering template.
- Playwright E2E suite (`tests/e2e/portfolio.spec.ts`) and `@axe-core/playwright` WCAG 2.1 AA accessibility suite (`tests/e2e/a11y.spec.ts`) wired into GitHub Actions CI (31 tests green).
- Lighthouse CI configuration (`lighthouserc.json`) enforcing `>= 95` across Performance, Accessibility, Best Practices, SEO and `CLS <= 0.01`, wired into GitHub Actions CI (verified `100/100/100/100` across all 5 audited routes).
