# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Restrained GPU-only editorial motion system (`src/styles/global.css`, `BaseLayout.astro`): tactile CTA/card micro-interactions (arrow glide, subtle `-2px` card hover, `active:scale(0.98)`, nav underline glide, theme-toggle & copy-status feedback), native CSS `@view-transition` cross-page fades with pinned header, smooth mobile drawer reveal, and progressive below-the-fold scroll reveals with strict `prefers-reduced-motion` compliance verified by `tests/e2e/motion.spec.ts`.
- Official Catppuccin icons (`@iconify-json/catppuccin`, build-time inline SVGs mapped to CSS variables) and matching UI icons across navigation, CTAs, project cards, stack badges, skills, contact cards, and footer.
- Dual-theme Catppuccin Latte (light) & Catppuccin Mocha (dark) design tokens supporting automatic `prefers-color-scheme` and an accessible header theme toggle, verified with axe-core WCAG 2.1 AA in both themes.
- Optimized WebP profile portrait (`astro:assets`, 1:1 cropped, `CLS = 0`) on Home (`/`) and About (`/sobre-mi`).
- Compressed chronological experience timeline (4 roles), education, languages, and updated skill areas on `/sobre-mi`.
- Env-driven `<ProjectLinks />` MDX component rendering repository links inside each case study's `Enlaces` section without hardcoding URLs in tracked source.
- Responsive/HCI documentation suite: expanded NFRs (`NFR-08`..`NFR-12`), fluid design tokens & component inventory (`docs/05-design/design-system.md`), UX/HCI rationale table (`docs/05-design/ux-rationale.md`), manual cross-OS responsive checklist (`docs/06-testing/responsive-checklist.md`), and 5-person usability test protocol (`docs/06-testing/usability-report.md`).
- Fluid `clamp()` typography & spacing tokens (`rem`-only), `@container` queries on `ProjectCard`, `prefers-reduced-motion`, `prefers-contrast: more`, safe-area insets (`viewport-fit=cover` + `env(safe-area-inset-*)`), responsive `widths`/`sizes` on portrait `<Image />`, and `>= 44×44` mobile touch targets.
- 8-device Playwright matrix (Chromium, Firefox, WebKit, iPhone SE, iPhone 15 Pro Max, Pixel 7, iPad portrait/landscape), 9-breakpoint + 200% zoom reflow tests, `>= 44×44` mobile touch-target audit, 32 mobile/desktop light/dark axe audits, 9 visual regression baselines (`375px`, `768px`, `1280px`), and Mobile (primary) + Desktop (secondary) Lighthouse CI gates in GitHub Actions.

### Fixed

- Fixed mobile menu toggle icon collision where both hamburger and close (`X`) icons rendered when open: visibility is now driven solely by `[aria-expanded]` on `[data-mobile-menu-toggle]` with synced `"Abrir menú"` / `"Cerrar menú"` labels and Escape focus restoration.
- Refactored `Header.astro` into a single-row compact sticky header on mobile (`<= 76px` tall at `320px` width) with an accessible collapsible menu drawer (`aria-expanded`, `aria-controls`, Escape-to-close) and single shared CV + ThemeToggle controls.
- Fixed dangling `aria-labelledby="engineering-layer-heading"` on Home, fixed WAI-ARIA `ThemeToggle` label/pressed pattern, added screen-reader context to project-card and `target="_blank"` links, added named footer `<nav>` and `44px` tap targets, and tightened `a11y.spec.ts` to zero WCAG 2.1 AA + `best-practice` violations across all severities plus keyboard skip-link and ARIA-ID integrity checks.
- Removed duplicate conditional blocks in `Footer.astro` and `proyectos/[slug].astro`, stripped meta self-referential stack copy from footer/home/about UI, and added a Playwright assertion preventing duplicate footer links.

### Changed

- Simplified project architecture, docs, case studies, and CI: collapsed 17 numbered SDLC docs into 3 focused guides (`docs/architecture.md`, `docs/decisions.md`, `docs/deploy.md`), removed 1-use/redundant components (`SectionHeading.astro`, `ProjectLinks.astro`, `src/i18n/types.ts`) and dead MDX `highlights` fields, tightened all 4 case studies into 4 non-repetitive evidence-first sections, replaced Home's repetitive 3-card engineering block with a direct link to `/sobre-mi`, dropped brittle macOS-only visual snapshots (`2.1 MB`) and duplicate desktop LHCI config, and consolidated Playwright into 3 focused specs across 3 high-signal projects.
- Simplified Home hero copy to use the single canonical positioning string (`Ingeniero de software full-stack con enfoque en calidad.`) in the lead and footer only, replaced the redundant role kicker with location/availability (`Lima, Perú · Abierto a oportunidades`), and moved `SDET` keywords strictly into `<meta name="keywords">` and JSON-LD `Person.knowsAbout`.
- Refined `/contacto` layout to an unboxed primary email block directly under the `<= 62ch` intro (`24px` rhythm between address and buttons, no stretched container) paired with a single top-aligned (`items-start`) boxed `"Contexto rápido"` panel at `lg+` (`16px` stacked gutter below `1024px`).
- Standardized one canonical Spanish positioning string (`Ingeniero de software full-stack con enfoque en calidad.`) in `src/i18n/es.ts` reused across footer, `/contacto` `Perfil` panel (`... (SDET)`), `<title>`, meta description, OG/Twitter tags, and `Person` JSON-LD; removed vertical centering on `/contacto`, aligned email and context cards to equal top/height at `lg+` (stacked `16px` gutter at `320px`/`768px`), updated copy feedback to `"Correo copiado"` with LinkedIn `<noscript>` fallback, and documented `NFR-13` (Email Privacy).
- Unified portfolio positioning across all routes, `<title>`, meta descriptions, OG/Twitter tags, `Person` JSON-LD, footer tagline, and project cards (`dominio + constante`) into a single hybrid identity stored in a typed i18n-ready layer (`src/i18n/es.ts`, `src/i18n/types.ts`), eliminating either/or framing; documented in `docs/05-design/content-guidelines.md` and `docs/05-design/ux-rationale.md`, and enforced by `tests/e2e/positioning.spec.ts`.
- Redesigned `/contacto` with an asymmetric 7/5 layout: single primary runtime-obfuscated email CTA (pre-filled subject + Copy button with `aria-live="polite"` `"Copiado"` feedback) paired with recruiter context (`Disponibilidad`, `Roles`, `Lima / UTC-5`, `Idiomas`), removing duplicate CV/GitHub/LinkedIn cards and obfuscating footer email across all static HTML pages.
- Externalized personal identity and contact links into build-time `PUBLIC_*` environment variables (`.env` gitignored, `.env.example` documented) instead of hardcoding them in source code.
- Removed all internal `TODO(content)` strings from rendered UI across pages, MDX case studies, and placeholder CV; added Playwright regression check blocking `TODO(` / `TODO:` text in rendered pages.

## [0.1.0] - 2026-12-19

### Added

- Project scaffold with Astro `7.5.2`, TypeScript strict, Tailwind CSS v4, `@astrojs/mdx`, `@astrojs/sitemap`, ESLint 10, Prettier, Husky, `lint-staged`, `commitlint`, and GitHub Issue/PR templates.
- Full SDLC documentation under `docs/` (vision & scope, FR/NFR, Gherkin user stories, roadmap/DoR/DoD, architecture overview, ADR-001 to ADR-005, design system, testing strategy & verified traceability matrix, Cloudflare Pages release notes, and `v0.1.0` retrospective).
- Base layout (`lang="es"`, SEO/Open Graph/canonical/skip-link), editorial design tokens, responsive Header/Footer, favicon, `robots.txt`, valid placeholder `/cv.pdf`, and MVP routes (`/`, `/proyectos`, `/proyectos/[slug]`, `/sobre-mi`, `/contacto`, `/404`).
- Four Zod-validated MDX case studies (`stockpulse`, `folium`, `dental-caries-app`, `dsp-audio-engine`) following the 6-section template plus one-line Credit Scoring mention on `/proyectos`.
- Playwright E2E suite (`tests/e2e/portfolio.spec.ts`) and `@axe-core/playwright` WCAG 2.1 AA suite (`tests/e2e/a11y.spec.ts`) with 31 passing checks wired into GitHub Actions CI.
- Lighthouse CI (`lighthouserc.json`) enforcing `>= 95` across Performance, Accessibility, Best Practices, SEO and `CLS <= 0.01`, wired into CI (verified `100/100/100/100` across all 5 audited routes).
- Polished `README.md` with setup instructions, scripts, architecture summary, quality gates, and CI/Lighthouse badges.
