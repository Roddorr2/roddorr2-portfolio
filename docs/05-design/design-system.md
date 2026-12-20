# Design System, Component Inventory & Wireframes

## 1. Visual Direction

- **Minimal, editorial, mobile-first, content-first.** Generous whitespace, sharp typographic hierarchy, crisp hairline borders, zero stock art, zero carousels, zero particle backgrounds, and zero implementation-detail leakage in the UI.
- **Readable line length:** Body prose constrained to `45–75ch` (`max-w-[68ch]` / `max-w-3xl`), index containers to `max-w-4xl` (`56rem`) so layouts scale gracefully from `320px` to `1920px+`.

## 2. Design Tokens (`src/styles/global.css`)

### Color Palette — Dual Theme (Catppuccin Latte & Catppuccin Mocha)

| Semantic Token        | Light (Catppuccin Latte) | Dark (Catppuccin Mocha) | High Contrast (`prefers-contrast: more`) | Usage                                 |
| --------------------- | ------------------------ | ----------------------- | ---------------------------------------- | ------------------------------------- |
| `--ui-surface`        | `#EFF1F5`                | `#1E1E2E`               | `#FFFFFF` / `#0B0B12`                    | Page background                       |
| `--ui-surface-raised` | `#FFFFFF`                | `#181825`               | `#FFFFFF` / `#11111B`                    | Cards & callout surfaces              |
| `--ui-ink`            | `#4C4F69` (`7.1:1+`)     | `#CDD6F4` (`11.5:1+`)   | `#111827` / `#FFFFFF`                    | Primary headings & body               |
| `--ui-ink-muted`      | `#5C5F77` (`5.7:1+`)     | `#BAC2DE` (`9.3:1+`)    | `#374151` / `#E5E7EB`                    | Secondary copy & metadata             |
| `--ui-border`         | `#CCD0DA`                | `#313244`               | `#6B7280` / `#9CA3AF`                    | Hairline borders                      |
| `--ui-border-strong`  | `#BCC0CC`                | `#45475A`               | `#374151` / `#D1D5DB`                    | Interactive borders & timeline rail   |
| `--ui-accent`         | `#1A56DB` (`5.5:1+`)     | `#89B4FA` (`8.0:1+`)    | `#1E40AF` / `#93C5FD`                    | Links, active indicators, focus rings |
| `--ui-on-accent`      | `#FFFFFF`                | `#11111B` (`9.3:1+`)    | `#FFFFFF` / `#000000`                    | Text/icons on primary buttons         |

### Fluid Typography Scale (`rem` + `clamp()`, zero fixed `px`)

| Token         | Value                                                        | Purpose                                                      |
| ------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `--text-xs`   | `0.75rem`                                                    | Monospace eyebrows, metadata, stack pills                    |
| `--text-sm`   | `0.875rem`                                                   | Navigation, card body copy, secondary controls               |
| `--text-base` | `clamp(1rem, 0.96rem + 0.2vw, 1.0625rem)`                    | Body prose & editorial copy                                  |
| `--text-lg`   | `clamp(1.0625rem, 1rem + 0.35vw, 1.1875rem)`                 | Hero & page subheadings                                      |
| `--text-h2`   | `clamp(1.25rem, 1.12rem + 0.65vw, 1.5rem)`                   | Section headings                                             |
| `--text-h1`   | `clamp(1.75rem, 1.45rem + 1.5vw, 2.375rem)`                  | Page `<h1>` display title                                    |
| `--font-sans` | System UI font stack (`ui-sans-serif, system-ui, ...`)       | Cross-OS instant paint (Windows, Linux, macOS, iOS, Android) |
| `--font-mono` | System monospace stack (`ui-monospace, SFMono-Regular, ...`) | Stack badges, dates, technical identifiers                   |

### Fluid Spacing, Radii & Breakpoints

| Category                 | Tokens / Values                                                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Spacing**              | `--space-page-x: clamp(1rem, 3vw, 1.5rem)`, `--space-section-y: clamp(2rem, 5vw, 4rem)`, `--space-card: clamp(1.125rem, 2.5vw, 1.5rem)` |
| **Safe Areas**           | `viewport-fit=cover` + `env(safe-area-inset-left/right/bottom)` on Header, Main, Footer; `min-h-dvh` on `<body>`                        |
| **Radii**                | `--radius-sm: 0.25rem` (badges/buttons), `--radius-md: 0.375rem` (cards), `--radius-full: 9999px` (portrait, timeline dot)              |
| **Breakpoints Verified** | `320`, `375`, `390` (mobile), `768`, `820`, `1024` (tablet), `1280`, `1440`, `1920` (desktop)                                           |
| **Container Queries**    | `@container` on `ProjectCard` (adapts metadata header row and padding to card container width, independent of viewport)                 |
| **User Preferences**     | `prefers-color-scheme`, `prefers-reduced-motion`, `prefers-contrast: more`, `:focus-visible` `2px` (`3px` in high contrast)             |

## 3. Component Inventory

| Component          | File                                  | Responsibilities                                                                                                              |
| ------------------ | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **BaseLayout**     | `src/layouts/BaseLayout.astro`        | HTML document shell, SEO/OG/canonical, zero-FOUC theme init, skip link, landmarks                                             |
| **Header**         | `src/components/Header.astro`         | Sticky top bar (`<= 76px` on mobile), desktop nav (`md+`), collapsible mobile drawer (`< md`), single shared CV + ThemeToggle |
| **Footer**         | `src/components/Footer.astro`         | Author identity + named contact/profile `<nav>` with `>= 44×44` tap targets                                                   |
| **ThemeToggle**    | `src/components/ThemeToggle.astro`    | Accessible WAI-ARIA toggle (`aria-label="Modo oscuro"`, `aria-pressed`) persisted in `localStorage`                           |
| **Icon**           | `src/components/Icon.astro`           | Build-time inline SVGs from `@iconify-json/catppuccin` + matching UI stroke icons mapped to `--ctp-*` tokens                  |
| **ProjectCard**    | `src/components/ProjectCard.astro`    | `@container`-aware summary card with domain icon, status, tech stack badges, and uniquely named case-study CTA                |
| **ProjectLinks**   | `src/components/ProjectLinks.astro`   | Env-driven repository & contact links inside MDX case-study `Enlaces` sections                                                |
| **SectionHeading** | `src/components/SectionHeading.astro` | Consistent eyebrow + `h2` (`id` wired to section `aria-labelledby`) + description                                             |

## 4. Wireframe Notes (Mobile / Tablet / Desktop)

- **Mobile (`320px–767px`):** Single-row compact sticky header (`roddorr` | `CV` + theme toggle + `☰` menu button; collapsible full-width vertical drawer); single-column stacked hero (`80×80` portrait above name + positioning + 2 wrapped CTAs); 1-column project cards and experience timeline (`<ol>`); full-width contact cards.
- **Tablet (`768px–1023px`):** Single-row desktop header (`roddorr` | 4 nav links + `CV (PDF)` + theme toggle); side-by-side portrait + hero heading; 2-column grids for project cards, education/languages, skills, and contact cards.
- **Desktop (`1024px–1920px+`):** Centered `max-w-4xl` editorial canvas (`max-w-3xl` reading column for case studies and `/sobre-mi`), generous whitespace margins, 3-column engineering pillars on Home, 2-column project grid.
