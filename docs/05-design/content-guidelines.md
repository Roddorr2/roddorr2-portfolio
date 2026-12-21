# Content & Positioning Guidelines

This document defines the canonical positioning, tone, and copy constraints enforced across the portfolio UI, metadata, JSON-LD, and future translations.

## 1. Core Positioning (One Hybrid Identity)

The portfolio presents **one unified engineering profile**, never a menu of separate roles:

- **Canonical positioning string (ES, single source of truth — hero lead, footer, `<title>`, meta, JSON-LD `Person.jobTitle`):** `Ingeniero de software full-stack con enfoque en calidad.`
- **Hero kicker (must add new information, never restate the role):** `Lima, Perú · Abierto a oportunidades` (or env-driven location + availability).
- **Identity (EN mirror):** `Full-stack software engineer with a quality focus.`
- **Method line (ES):** `Diseño, construyo y verifico sistemas completos: del requisito al pipeline.`
- **Method line (EN mirror):** `I design, build, and verify complete systems — from requirement to pipeline.`
- **Search keywords (metadata / JSON-LD `knowsAbout` only — not repeated in visible Home hero copy):** `SDET`, `Calidad de software`, `Ingeniero de software full-stack`.
- **`Perfil` panel line (`/contacto`):** `Ingeniero de software full-stack con enfoque en calidad (SDET)`

## 2. Breadth as Evidence, Not Claim

Breadth is shown by naming concrete domains paired with the engineering constant that unites them:

| Project           | Domain                                | Engineering Constant                                                                                  |
| ----------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| StockPulse        | Inventario en tiempo real (WMS)       | Arquitectura hexagonal, bloqueo optimista (`@Version`) y pruebas de integración con Testcontainers.   |
| Folium            | Gestión bibliotecaria (IFLA LRM)      | Modelo de dominio explícito (`Work/Expression/Manifestation/Item`), roles con Sanctum y alcance real. |
| Dental Caries App | Software de apoyo clínico (académico) | Python 3.11, trazabilidad BDD/Gherkin, arquitectura Hexagonal/CQRS y CI.                              |
| DSP Audio Engine  | Procesamiento digital de audio        | Go 1.23 sin dependencias externas, cobertura >85%, fuzzing y benchmarks reproducibles.                |

## 3. Copy Rules

1. **No either/or framing between disciplines:** Never write `X o Y`, `either/or`, or slash/separator pairs (`Full-stack / QA`, `Desarrollo Web · QA Automation`, `QA / SDET`, `fullstack o automatización`) in headings, intros, `<title>`, meta descriptions, OG/Twitter tags, nav labels, JSON-LD, or footer.
2. **One qualified noun phrase:** One discipline qualifies the other (`full-stack con enfoque en calidad`), never two parallel roles.
3. **Kicker adds new information:** Eyebrows/kickers above headings must carry new context (e.g., location and availability) and must never restate the role or headline directly beneath them.
4. **No empty filler:** Avoid `multidisciplinario`, `todoterreno`, `me adapto a todo`, `apasionado`, or vague superlatives. Replace claims with verifiable evidence (tests, CI gates, coverage, benchmarks, ADRs).
5. **Voice & tone:** Direct, confident, first person singular (`Diseño, construyo y verifico...`, `Egresé...`, `Escríbeme...`), short sentences.
6. **i18n-ready structure:** Keep Spanish primary in `src/i18n/es.ts` implementing `src/i18n/types.ts` so `src/i18n/en.ts` maps 1:1 without editing component markup.
7. **Zero implementation leakage:** Never expose internal `TODO(...)` markers or meta self-narration about how the site was built in visitor-facing UI.

## 4. Forbidden Patterns (Enforced in CI)

Verified automatically across every route's visible body text, `<title>`, `<meta name="description">`, OG/Twitter tags, and JSON-LD in `tests/e2e/positioning.spec.ts`:

- Either/or discipline framing:
  - `/\bfull-?stack\b[^.!?\n]{0,40}\bo\b[^.!?\n]{0,40}\b(qa|sdet|automatizaci[oó]n)\b/i`
  - `/\bdesarrollo\s+web\b[^.!?\n]{0,25}(\bo\b|[·/|])[^.!?\n]{0,25}\b(qa|sdet|automatizaci[oó]n)\b/i`
  - `/\bfull-?stack\b\s*[·/|]\s*\b(qa|sdet|automatizaci[oó]n)\b/i`
  - `/\bqa\s*\/\s*sdet\b/i`
  - `/\beither\b[^.!?\n]{0,40}\bor\b[^.!?\n]{0,40}\b(sdet|qa|full-?stack)\b/i`
- Filler buzzwords:
  - `/\b(multidisciplinari[oa]|todoterreno|apasionad[oa]|me adapto a todo)\b/i`

## 5. External CV Alignment (`TODO(content)`)

When updating the source document for `public/cv.pdf`, mirror the same positioning:

- **Header subtitle under name:** `Ingeniero de software full-stack con enfoque en calidad y automatización de pruebas`
- **Opening summary sentence:** `Ingeniero de Sistemas Computacionales con más de un año de experiencia diseñando, construyendo y verificando sistemas web completos: del requisito al pipeline.`
