# Architecture

Static portfolio built with **Astro 7** (SSG), **TypeScript (`strict`)**, **Tailwind CSS v4**, and **MDX Content Collections**.

## Key Technical Choices

- **Astro static output over Next.js:** Content-heavy personal site with zero server state; Astro ships static HTML + CSS with zero client-side framework hydration (`100/100/100/100` Lighthouse).
- **No backend:** Contact uses runtime-assembled `mailto:` + copy-to-clipboard; CV is a static PDF at `public/cv.pdf`. Zero database, form-spam surface, or hosting cost.
- **Zod-validated MDX Content Collections (`src/content.config.ts`):** Project case studies live in `src/content/projects/*.mdx` with build-time schema checks so broken metadata fails the build immediately.
- **Tailwind CSS v4 + CSS custom properties (`src/styles/global.css`):** Semantic tokens power both **Catppuccin Latte** (light) and **Catppuccin Mocha** (dark) themes, fluid `clamp()` typography, and build-time `@iconify-json/catppuccin` SVG icons (`src/lib/catppuccin-icons.ts`).
- **Cloudflare Pages hosting:** Unlimited static bandwidth, global edge CDN, and automatic preview URLs per pull request.

## Directory Layout

```text
├── .github/workflows/ci.yml   # Lint, typecheck, build, Playwright/axe, Lighthouse CI
├── docs/                      # functional-requirements, non-functional-requirements, user-stories, test-cases, architecture, decisions, deploy
├── public/                    # cv.pdf, favicon.svg, robots.txt
├── src/
│   ├── assets/                # Optimized WebP profile image
│   ├── components/            # Header, Footer, Icon, ProjectCard, ThemeToggle
│   ├── config/site.ts         # Runtime env config & nav routes
│   ├── content/projects/      # Four MDX case studies
│   ├── i18n/es.ts             # Typed Spanish copy layer (EN mirror ready)
│   ├── layouts/BaseLayout.astro
│   ├── lib/                   # Catppuccin icon mapper & email obfuscator
│   ├── pages/                 # /, /proyectos, /proyectos/[slug], /sobre-mi, /contacto, /404
│   └── styles/global.css
└── tests/e2e/                 # core.spec.ts, a11y.spec.ts, responsive-motion.spec.ts
```
