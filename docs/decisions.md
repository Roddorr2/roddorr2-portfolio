# Design, Copy & Quality Decisions

Only non-obvious constraints enforced in code and tests live here.

## Positioning & Copy (`src/i18n/es.ts`)

- **Single canonical identity:** `Ingeniero de software full-stack con enfoque en calidad.` Stored once in `src/i18n/es.ts` and reused verbatim across Home hero lead, footer, `<title>`, meta descriptions, OG/Twitter tags, and `Person` JSON-LD `jobTitle`.
- **Method line:** `Diseño, construyo y verifico sistemas completos: del requisito al pipeline.`
- **No either/or discipline framing:** Never present the profile as a choice (`full-stack o SDET`, `Desarrollo Web · QA`, `QA / SDET`) or use empty filler (`multidisciplinario`, `todoterreno`, `apasionado`). Enforced automatically by `tests/e2e/core.spec.ts`.
- **Kickers add new information:** Above-heading eyebrows carry context (e.g. location/availability) rather than restating the role beneath them.
- **Search keywords stay in metadata:** `SDET` is kept in `<meta name="keywords">`, JSON-LD `Person.knowsAbout`, and the single `/contacto` `Perfil` line—never as a second option.
- **i18n-ready structure:** All UI copy lives in `src/i18n/es.ts` (`export type SiteCopy = typeof COPY_ES`) so an English mirror (`en.ts`) maps 1:1 later.

## Email Privacy (`src/lib/obfuscate.ts`)

- Built HTML in `dist/` and served page source must never contain a plain email address or raw `mailto:` attribute.
- Email parts are split and encoded at build time, assembled client-side at runtime for the visible address, `mailto:` link (with prefilled subject), and **Copiar correo** button (`aria-live="polite"` `"Correo copiado"`).
- Non-JS visitors receive a graceful fallback pointing to LinkedIn in the footer.

## Layout, Accessibility & Motion

- **WCAG 2.1 AA:** Strict zero-violation `@axe-core/playwright` checks across desktop and mobile in both light and dark themes, semantic landmarks, skip link, `>= 44×44` CSS px mobile touch targets, and 320px reflow without horizontal overflow.
- **Mobile header:** Single-row sticky header; menu icon swap (`menu` vs `close`) is driven strictly by `[aria-expanded]` on the toggle button with synced `"Abrir menú"` / `"Cerrar menú"` labels and `Escape` focus return.
- **`/contacto` layout:** Unboxed primary email action (`24px` rhythm directly under a `<= 62ch` intro) beside a single top-aligned boxed `Contexto rápido` panel (`items-start` at `lg+`, stacked `16px` gutter below `1024px`). No duplicated CV/GitHub/LinkedIn cards.
- **Restrained GPU-only motion:** Tactile `transform`/`opacity` micro-interactions, native CSS `@view-transition`, `180ms` mobile drawer glide, and progressive below-the-fold scroll reveals that never hide above-the-fold LCP and disable cleanly under `prefers-reduced-motion: reduce`.
