# ADR-003: MDX via Astro Content Collections

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

The portfolio's engineering credibility relies on four structured case studies (StockPulse, Folium, Dental Caries App, DSP Audio Engine) that share consistent metadata (stack, role, status, links, summary) while allowing rich prose, lists, and code blocks.

## Decision

Store case studies as **MDX files under `src/content/projects/`** managed through Astro's Content Collections (`src/content.config.ts`) with strict **Zod schema validation**.

## Consequences

- **Positive:** Build-time validation catches missing required frontmatter fields or invalid types before deployment. Git-versioned prose keeps PR reviews clean and enables adding MDX components (e.g., callouts or diagrams) later without migrating data.
- **Negative:** Requires rebuilding and redeploying to edit content (desirable here because every content change goes through Git, lint, and CI verification).

## Alternatives Considered

- **Hardcoded `.astro` pages per project:** Duplicates layout/metadata wiring and loses schema-enforced consistency across case studies.
- **Headless CMS (Sanity, Contentful):** Violates static simplicity, adds runtime/build credentials, and separates content from Git history.
