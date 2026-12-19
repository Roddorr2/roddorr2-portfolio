# Design System & Wireframe Notes (`v0.1.0`)

## 1. Visual Direction

- **Minimal, editorial, content-first, mobile-first.** Generous whitespace, sharp typographic hierarchy, crisp hairline borders, zero decorative clutter (no stock art, no carousels, no particle backgrounds, no animations).
- **Single-column reading measure (`max-w-3xl` / `~68ch`)** for long-form case studies and a clean **`max-w-4xl`** container for index pages so recruiters can scan in seconds without eye strain.

## 2. Design Tokens

Defined in `src/styles/global.css` via Tailwind CSS v4 `@theme`:

### Color Palette (High Contrast — WCAG 2.1 AA/AAA)

| Token                    | Hex       | Usage                                            | Contrast vs `#FAFAFA`                    |
| ------------------------ | --------- | ------------------------------------------------ | ---------------------------------------- |
| `--color-surface`        | `#FAFAFA` | Page background                                  | —                                        |
| `--color-surface-raised` | `#FFFFFF` | Elevated cards / callout surfaces                | —                                        |
| `--color-ink`            | `#111827` | Primary headings & body text                     | `16.9:1` (AAA)                           |
| `--color-ink-muted`      | `#4B5563` | Secondary descriptions & metadata                | `7.2:1` (AAA)                            |
| `--color-border`         | `#E5E7EB` | Hairline dividers & card borders                 | —                                        |
| `--color-accent`         | `#1D4ED8` | Primary links, active indicators, focus outlines | `6.4:1` (AA Large / AAA Normal on white) |
| `--color-accent-hover`   | `#1E40AF` | Hover/active state for primary controls          | `8.5:1` (AAA)                            |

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
