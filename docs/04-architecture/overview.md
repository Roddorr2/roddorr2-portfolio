# Architecture Overview (`v0.1.0`)

## 1. Architectural Style

`roddorr-portfolio` is a **100% static, content-first web application** built with Astro's Static Site Generation (SSG). Every route compiles at build time into plain HTML, CSS, and minimal assets (`dist/`) with **zero client-side JavaScript shipped by default** and **no backend runtime**.

```text
src/content/projects/*.mdx  ──► Astro Content Collections (Zod schema validation)
src/layouts/ + src/components/ + src/pages/
                             │
                             ▼ (astro build + Tailwind CSS v4 + @astrojs/sitemap)
                           dist/ (pure static HTML/CSS/SVG/PDF/XML)
                             │
             ┌───────────────┴────────────────┐
             ▼                                ▼
  GitHub Actions Quality Gates       Cloudflare Pages Edge CDN
  - ESLint + Prettier + astro check  - Production deploy (main)
  - Playwright E2E + axe-core        - Automatic PR preview URLs
  - Lighthouse CI (>= 95 all 4)
```

## 2. Module Boundaries

- **`src/content.config.ts` & `src/content/projects/`**: Single source of truth for case studies, validated at build time via Zod schemas (Content Layer API).
- **`src/config/site.ts`**: Centralized metadata, navigation links, contact endpoints, and i18n-ready copy metadata (`lang: 'es'` in `v0.1.0`).
- **`src/layouts/BaseLayout.astro`**: Owns HTML document structure, `<head>` SEO/Open Graph/canonical tags, skip-to-content link, header, `<main>`, and footer landmarks.
- **`src/components/`**: Stateless, semantic Astro UI primitives (`Header`, `Footer`, `ProjectCard`, `Badge`, `SectionHeading`).
- **`src/pages/`**: File-based static routes (`/`, `/proyectos`, `/proyectos/[slug]`, `/sobre-mi`, `/contacto`, `/404`).
- **`public/`**: Static verbatim assets (`favicon.svg`, `robots.txt`, `cv.pdf`).

## 3. Bilingual Readiness (`M6` Path)

Although `v0.1.0` ships Spanish-only (`lang="es"`), site metadata and route labels live in `src/config/site.ts` and `BaseLayout.astro` accepts an explicit `lang` prop. Adding `/en/` in `M6` requires enabling Astro's built-in `i18n` routing (`defaultLocale: 'es'`, `locales: ['es', 'en']`) and adding English content entries without refactoring core layouts or components.

## 4. Architecture Decision Records

- [ADR-001: Astro over Next.js](./adr/ADR-001-astro-over-nextjs.md)
- [ADR-002: No Backend — Static-Only Delivery](./adr/ADR-002-no-backend-static-only.md)
- [ADR-003: MDX via Astro Content Collections](./adr/ADR-003-mdx-content-collections.md)
- [ADR-004: Tailwind CSS for Styling](./adr/ADR-004-tailwind-css.md)
- [ADR-005: Cloudflare Pages over Vercel](./adr/ADR-005-cloudflare-pages-over-vercel.md)
