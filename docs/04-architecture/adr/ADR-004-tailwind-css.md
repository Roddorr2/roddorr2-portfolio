# ADR-004: Tailwind CSS for Styling

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

The visual direction calls for a minimal, editorial, mobile-first, high-contrast interface with consistent spacing, typography, and accessible focus rings — built quickly and maintained cleanly alongside Astro components.

## Decision

Use **Tailwind CSS v4** (`@tailwindcss/vite`) with semantic design tokens defined via `@theme` in `src/styles/global.css`.

## Consequences

- **Positive:** Generates a tiny, tree-shaken CSS bundle with zero runtime cost. Design tokens (`@theme`) keep color contrast, typography, and spacing consistent across components. `prettier-plugin-tailwindcss` enforces deterministic class ordering.
- **Negative:** Long utility class strings can reduce markup readability if overused; mitigated by extracting reusable Astro components (`ProjectCard`, `Header`, `Footer`) and defining prose typography rules cleanly in `src/styles/global.css`.

## Alternatives Considered

- **Scoped CSS only:** Clean in Astro, but slower to maintain consistent responsive spacing and focus utilities across files without duplicating rules.
- **Component UI library (Material UI, Chakra, DaisyUI):** Adds visual bloat and risks a generic template look, contradicting Section 9's editorial direction.
