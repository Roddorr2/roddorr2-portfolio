# ADR-001: Astro over Next.js

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

The portfolio is a read-only, content-driven site with strict performance (`Lighthouse >= 95`), layout stability (`CLS = 0`), and minimal maintenance goals. It does not require interactive client-side state, authentication, or server-rendered APIs.

## Decision

Use **Astro** (static output mode) with strict TypeScript instead of Next.js.

## Consequences

- **Positive:** Ships zero client-side JavaScript by default, making `95–100` Lighthouse Performance straightforward and deterministic in CI. First-class Content Collections with Zod schema validation fit MDX case studies cleanly. Fast static builds (`< 1s` at MVP scale).
- **Negative:** Smaller ecosystem than React/Next.js for complex SPA widgets (irrelevant for `v0.1.0`; Astro islands can add isolated interactivity later if ever needed). Requires Node `>= 22.23.4` on Astro 7.

## Alternatives Considered

- **Next.js (App Router + static export):** Unnecessary React runtime hydration overhead for static documents; higher bundle weight and hydration complexity without user benefit.
- **Plain HTML/CSS:** Harder to maintain shared layouts, typed MDX case studies, and automatic sitemaps cleanly.
