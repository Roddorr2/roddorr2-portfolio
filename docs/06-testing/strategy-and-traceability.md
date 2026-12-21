# Testing Strategy, Device Matrix & Traceability Matrix (`v0.1.0`)

## 1. Quality Gates & Testing Pyramid

Because the site is 100% static with no complex client-side business logic, testing focuses on **static analysis + multi-browser E2E + responsive/touch/reflow verification + automated accessibility + visual regression + mobile-first Lighthouse CI**:

1. **Static Analysis:** `npm run lint`, `npm run format:check`, `npm run check` (`astro check`), and Zod v4 Content Collection validation on build.
2. **Functional & Smoke E2E (`tests/e2e/portfolio.spec.ts`):** Verifies every MVP route (`200`), zero console/page errors, zero UI leakage, navigation, case studies, scope honesty disclosures, real `/cv.pdf`, `/robots.txt`, `/sitemap-index.xml`, sticky header, theme toggle, and compressed experience timeline.
3. **Responsive, Reflow & Touch-Target Matrix (`tests/e2e/responsive.spec.ts`):** Runs across 8 device projects (Chromium, Firefox, WebKit) plus all 9 breakpoints (`320, 375, 390, 768, 820, 1024, 1280, 1440, 1920`, portrait & landscape), verifying zero horizontal overflow (`scrollWidth <= clientWidth`), zero critical overlap, 200% font-size scaling reflow, touch targets `>= 44×44` CSS px on mobile, and keyboard/touch menu navigation.
4. **Automated Accessibility (`tests/e2e/a11y.spec.ts`):** `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `best-practice`, zero violations across all severities) at **mobile (`375px`) and desktop (`1280px`)** in both **Latte (light) and Mocha (dark)**, plus dangling ARIA ID checks, external-link announcements, and keyboard skip-link focus.
5. **Visual Regression (`tests/e2e/visual.spec.ts`):** `toHaveScreenshot()` baselines for `/`, `/proyectos`, and `/proyectos/stockpulse` at `375px` (mobile), `768px` (tablet), and `1280px` (desktop). Diffs are reviewed in PRs; baselines are never blindly auto-updated.
6. **Lighthouse CI (Mobile Primary + Desktop Secondary):** `lighthouserc.json` (mobile) and `lighthouserc.desktop.json` (desktop) enforce `>= 95` in Performance, Accessibility, Best Practices, and SEO, plus `CLS < 0.1` (`<= 0.01`), `LCP < 2.5s`, and `TBT <= 200ms`.
7. **Human Validation:** Pre-release manual cross-OS/real-device checklist ([responsive-checklist.md](./responsive-checklist.md)) and 5-person moderated think-aloud usability study ([usability-report.md](./usability-report.md)).

## 2. Playwright Device Matrix (`playwright.config.ts`)

| Project           | Engine   | Viewport / Device Profile             | Primary Focus                                                         |
| ----------------- | -------- | ------------------------------------- | --------------------------------------------------------------------- |
| `desktop-chrome`  | Chromium | `1280×800`                            | Full E2E, axe (mobile + desktop), visual regression, breakpoint sweep |
| `desktop-firefox` | Firefox  | `1280×800`                            | Cross-engine layout, reflow, sticky header                            |
| `desktop-safari`  | WebKit   | `1280×800`                            | Safari/WebKit rendering, `dvh`, backdrop blur                         |
| `iphone-se`       | WebKit   | `375×667` (`iPhone SE`)               | Small iOS, `>= 44×44` touch targets, mobile drawer                    |
| `iphone-large`    | WebKit   | `430×932` (`iPhone 15 Pro Max`)       | Large iOS, safe-area insets                                           |
| `pixel-android`   | Chromium | `412×915` (`Pixel 7`)                 | Android Chrome touch targets & layout                                 |
| `ipad-portrait`   | WebKit   | `810×1080` (`iPad (gen 7)`)           | Tablet portrait breakpoint (`md+`)                                    |
| `ipad-landscape`  | WebKit   | `1080×810` (`iPad (gen 7) landscape`) | Tablet landscape                                                      |

## 3. Traceability Matrix (`FR / NFR → US → Test → Status`)

| Req ID   | User Story | Verification / Test File                                                                                                                            | Branch / Commit                             | Status          |
| -------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | --------------- |
| `FR-01`  | `US-01`    | `tests/e2e/portfolio.spec.ts` (Home CTAs & positioning)                                                                                             | `fd75035`, `161cae0`                        | Verified        |
| `FR-02`  | `US-02`    | `tests/e2e/portfolio.spec.ts` (Projects index + Credit Scoring line)                                                                                | `fd75035`, `44116cb`                        | Verified        |
| `FR-03`  | `US-03`    | `tests/e2e/portfolio.spec.ts` (4 MDX case studies + 6 sections + honesty) + Zod v4 build                                                            | `9377f5d`, `06c48b8`                        | Verified        |
| `FR-04`  | `US-04`    | `tests/e2e/portfolio.spec.ts` (`/cv.pdf` HTTP 200 + `application/pdf` + `%PDF-`)                                                                    | `504a8e3`                                   | Verified        |
| `FR-05`  | `US-05`    | `tests/e2e/portfolio.spec.ts` (`/sobre-mi` 4-item timeline, education, skills)                                                                      | `97acccc`                                   | Verified        |
| `FR-06`  | `US-06`    | `tests/e2e/portfolio.spec.ts` (`/contacto` mailto/GitHub/LinkedIn + `rel`)                                                                          | `3aea107`                                   | Verified        |
| `FR-07`  | `US-07`    | `tests/e2e/portfolio.spec.ts` (sticky header, drawer, landmarks) & `tests/e2e/a11y.spec.ts`                                                         | `d295f82`, `8c6420c`                        | Verified        |
| `FR-08`  | `US-08`    | `tests/e2e/portfolio.spec.ts` (meta/OG/robots/sitemap) & `lighthouserc.json`                                                                        | `fd75035`, `c94f66d`                        | Verified        |
| `NFR-01` | `US-08`    | `lighthouserc.json` (Mobile primary: `100/100/100/100`) & `lighthouserc.desktop.json` (Desktop: `100/100/100/100`)                                  | `test/device-matrix-visual-lhci`            | Verified        |
| `NFR-02` | `US-07`    | `tests/e2e/a11y.spec.ts` (32 mobile + desktop × light + dark axe-core WCAG 2.1 AA + best-practice audits)                                           | `faa5329`, `test/device-matrix-visual-lhci` | Verified        |
| `NFR-03` | `US-08`    | `lighthouserc.json` (`CLS <= 0.01`, `LCP < 2.5s`) + Astro `<Image />` `widths`/`sizes`                                                              | `597faf7`, `test/device-matrix-visual-lhci` | Verified        |
| `NFR-04` | `US-01`    | `tests/e2e/breakpoints.spec.ts` & `responsive.spec.ts` (9 breakpoints `320..1920`, portrait & landscape, no overlap)                                | `test/device-matrix-visual-lhci`            | Verified        |
| `NFR-05` | `US-03`    | `tests/e2e/portfolio.spec.ts` (zero `console.error`/`pageerror`, zero UI leakage)                                                                   | `3aea107`, `1b046f5`                        | Verified        |
| `NFR-06` | —          | `.github/workflows/ci.yml` (`lint`, `format:check`, `check`, `build`)                                                                               | `f6757a6`                                   | Verified        |
| `NFR-07` | —          | `.gitignore` (`.env`), `git grep` hygiene check                                                                                                     | `3aea107`                                   | Verified        |
| `NFR-08` | `US-01`    | `tests/e2e/breakpoints.spec.ts` (200% font-size reflow, `rem` + `clamp()` scale)                                                                    | `597faf7`, `test/device-matrix-visual-lhci` | Verified        |
| `NFR-09` | `US-07`    | `tests/e2e/responsive.spec.ts` (`>= 44×44` CSS px mobile touch targets on iPhone SE, iPhone 15 Pro Max, Pixel 7)                                    | `597faf7`, `test/device-matrix-visual-lhci` | Verified        |
| `NFR-10` | `US-07`    | `src/styles/global.css` (`prefers-color-scheme`, `prefers-reduced-motion`, `prefers-contrast`, `dvh`, safe-area)                                    | `597faf7`                                   | Verified        |
| `NFR-11` | —          | `playwright.config.ts` (8-device Chromium/Firefox/WebKit matrix) + `tests/e2e/visual.spec.ts` + `responsive-checklist.md`                           | `test/device-matrix-visual-lhci`            | Verified        |
| `NFR-12` | —          | `docs/06-testing/usability-report.md` (5-person moderated think-aloud study)                                                                        | Pending live preview                        | Pending Preview |
| `NFR-13` | `US-04`    | `tests/e2e/portfolio.spec.ts` (static HTML email obfuscation + runtime `mailto:` + `"Correo copiado"`), `positioning.spec.ts` (JSON-LD email check) | `fix/contact-layout-single-positioning`     | Verified        |
| `NFR-13` | `US-04`    | `tests/e2e/portfolio.spec.ts` (static HTML email obfuscation + runtime `mailto:` + `"Correo copiado"`), `positioning.spec.ts` (JSON-LD email check) | `fix/contact-layout-single-positioning`     | Verified        |
