# Design System & Wireframe Notes (`v0.1.0`)

## 1. Visual Direction

- **Minimal, editorial, content-first, mobile-first.** Generous whitespace, sharp typographic hierarchy, crisp hairline borders, zero decorative clutter (no stock art, no carousels, no particle backgrounds, no animations).
- **Single-column reading measure (`max-w-3xl` / `~68ch`)** for long-form case studies and a clean **`max-w-4xl`** container for index pages so recruiters can scan in seconds without eye strain.

## 2. Design Tokens

Defined in `src/styles/global.css` via Tailwind CSS v4 `@theme`:

### Color Palette — Dual Theme (Catppuccin Latte & Catppuccin Mocha)

Defined in `src/styles/global.css` via CSS custom properties (`:root` for Latte light, `@media (prefers-color-scheme: dark)` + `:root[data-theme='dark']` for Mocha dark):

| Semantic Token        | Light (Catppuccin Latte)         | Dark (Catppuccin Mocha)           | Usage                         |
| --------------------- | -------------------------------- | --------------------------------- | ----------------------------- |
| `--ui-surface`        | `#EFF1F5` (Latte Base)           | `#1E1E2E` (Mocha Base)            | Page background               |
| `--ui-surface-raised` | `#FFFFFF`                        | `#181825` (Mocha Mantle)          | Elevated cards & callouts     |
| `--ui-ink`            | `#4C4F69` (Latte Text, `7.1:1+`) | `#CDD6F4` (Mocha Text, `11.5:1+`) | Primary headings & body text  |
| `--ui-ink-muted`      | `#5C5F77` (`5.7:1+`)             | `#BAC2DE` (Subtext1, `9.3:1+`)    | Secondary copy & metadata     |
| `--ui-border`         | `#CCD0DA` (Latte Surface0)       | `#313244` (Mocha Surface0)        | Hairline dividers & borders   |
| `--ui-accent`         | `#1A56DB` (`5.5:1+` on Base)     | `#89B4FA` (Mocha Blue, `8.0:1+`)  | Links, active states, focus   |
| `--ui-on-accent`      | `#FFFFFF`                        | `#11111B` (Mocha Crust, `9.3:1+`) | Text/icons on primary buttons |

### Iconography

- Official **Catppuccin Icons** (`@iconify-json/catppuccin`, build-time inline SVG, zero runtime JS) mapped from Macchiato hexes onto CSS custom properties (`--ctp-*`) so every technology and domain icon automatically adapts between **Latte** and **Mocha**.
- Companion UI icons (`mail`, `github`, `linkedin`, arrows, `sun`/`moon`) share the same 16×16 stroke style and `--ctp-*` palette tokens.

### Typography

- **Sans (`--font-sans`):** System UI stack (`ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`) — zero webfont network cost, instant First Contentful Paint, and zero layout shift (`CLS = 0`).
- **Mono (`--font-mono`):** System monospace stack (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`) — used sparingly for technical tags, metadata, and code identifiers.
- **Scale:** `h1` (`2rem`–`2.5rem`, tight tracking), `h2` (`1.375rem`–`1.5rem`), body (`1rem` / `1.65` line-height), small metadata (`0.875rem`).

### Accessibility Interaction Rules

- Persistent visible focus ring (`outline: 2px solid var(--color-accent); outline-offset: 2px`) via `:focus-visible`.
- Skip link (`Saltar al contenido principal`) visually hidden until focused.
- Minimum interactive target height `>= 44px` on primary navigation and CTA buttons.

## 3. Page Wireframe Notes

- **Header (all pages):** Left: brand/wordmark link (`/`). Right: horizontal wrapping nav (`Inicio`, `Proyectos`, `Sobre mí`, `Contacto`, `CV`). Single row on desktop, clean wrapping without hamburger JS dependency on `320px+`.
- **Home (`/`):**
  1. Hero band: Role eyebrow (mono) + concise `h1` + 2-line positioning + primary CTA (`Ver proyectos`) + secondary CTAs (`Contacto`, `Descargar CV (PDF)`).
  2. Featured Projects band: 2×2 responsive grid (1 column on mobile, 2 on `md+`) linking to the 4 case studies + link to full index.
  3. Engineering & QA Snapshot band: Concise 3-point summary of engineering/SDET habits (architecture, automated testing, CI/CD).
- **Projects (`/proyectos`):** Intro + 4 full project cards (summary, role/domain tag, tech stack tags, link to case study) + compact "Otros proyectos" section with a single-line mention and link for Credit Scoring.
- **Case Study (`/proyectos/[slug]`):** Breadcrumb back to `/proyectos` → Title, summary, metadata bar (stack, role, status) → Editorial prose body strictly following the 6 sections (`Problema`, `Mi rol`, `Decisiones técnicas clave`, `Resultados y evidencia`, `Qué aprendí`, `Enlaces`).
- **About (`/sobre-mi`):** Concise profile narrative + structured stack/QA competencies + education/availability placeholders (`TODO(content)`).
- **Contact (`/contacto`):** Direct `mailto:` CTA, GitHub, LinkedIn, and CV download card with zero forms.
