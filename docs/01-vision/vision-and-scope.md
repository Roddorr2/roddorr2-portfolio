# Vision & Scope (`v0.1.0`)

## 1. Product Vision

`roddorr-portfolio` is a personal software engineering portfolio built as a flagship engineering artifact for a Software/Systems Engineering graduate targeting a first role in **Web Development / QA Automation (SDET-leaning)**.

The site serves two distinct audiences simultaneously:

1. **Recruiter Layer (60–90 second scan):** Immediately communicates who the engineer is, target roles, four featured case studies, downloadable CV, and direct contact links without visual clutter.
2. **Tech Lead / Hiring Manager Layer (5–10 minute audit):** Demonstrates engineering discipline through clean repository structure, Architecture Decision Records (ADRs), strict TypeScript, automated E2E + accessibility tests, Lighthouse CI quality gates, and a documented SDLC.

## 2. Target Personas

| Persona                 | Goal                                                 | Time Budget   | Primary Signals Sought                                                                                                    |
| ----------------------- | ---------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Technical Recruiter** | Verify role fit, stack relevance, and contactability | 60–90 seconds | Clear positioning, scannable project summaries, working CV PDF, fast mobile load, direct email/LinkedIn                   |
| **Tech Lead / QA Lead** | Evaluate engineering rigor and testing maturity      | 5–10 minutes  | Real architectural tradeoffs in case studies, honest scope boundaries, clean repo, ADRs, Playwright + axe tests, green CI |

## 3. Scope for MVP (`v0.1.0`)

### In Scope

- **Spanish-first public site (`lang="es"`)**, structured cleanly to add English (`/en/`) in `M6`.
- **Home (`/`):** Headline, 2-line positioning, primary CTA (Projects), secondary CTA (Contact / CV), featured projects preview.
- **Projects Index (`/proyectos`):** Four featured case studies plus a one-line mention with link for the Credit Scoring project.
- **Four MDX Case Studies (`/proyectos/<slug>`):** StockPulse, Folium, Dental Caries App, and DSP Audio Engine using the 6-part template (`Problem → My role → Key technical decisions → Result/evidence → What I learned → Links`).
- **About (`/sobre-mi`):** Engineering focus (Web Dev + QA/SDET), background placeholders, core stack.
- **Contact (`/contacto`):** Direct `mailto:` link, GitHub, LinkedIn, and CV download (no backend form).
- **Static CV PDF (`/cv.pdf`):** Valid placeholder PDF until final CV is supplied.
- **Core Technical Baselines:** Shared layout, responsive navigation (`320px+`), keyboard navigability, WCAG 2.1 AA, Open Graph, canonical URLs, `sitemap-index.xml`, `robots.txt`, SVG favicon.
- **Automated Quality Gates:** ESLint, Prettier, `astro check`, Playwright E2E, `@axe-core/playwright`, and Lighthouse CI (`>= 95` across all 4 categories).

### Out of Scope for `v0.1.0` (Deferred to `M6+`)

- English translation (`/en/` routes and language switcher)
- Blog / technical articles section
- Dark mode toggle
- Decorative animations or motion libraries
- Web analytics / cookie banners
- Full case-study card for Credit Scoring (one-line link only in `v0.1.0`)
- Backend contact API or CMS
