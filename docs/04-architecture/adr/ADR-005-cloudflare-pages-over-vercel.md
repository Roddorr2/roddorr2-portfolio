# ADR-005: Cloudflare Pages over Vercel

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

The portfolio produces a pure static bundle (`dist/`) and requires fast global delivery, HTTPS, zero-cost hosting, and automatic preview deployments for pull requests. No custom domain is purchased yet for `v0.1.0`.

## Decision

Deploy to **Cloudflare Pages** (`*.pages.dev`) connected directly to the GitHub repository, using `npm run build` and output directory `dist` with `NODE_VERSION=24`.

## Consequences

- **Positive:** Purpose-built global edge CDN for static assets with unlimited bandwidth and requests on the free tier, automatic PR preview URLs, and clean alignment with ADR-002 (no backend/SSR needed). Avoids Vercel Hobby bandwidth limits and non-commercial plan caveats.
- **Negative:** Cloudflare is gradually converging full-stack workflows onto Cloudflare Workers (Static Assets), and Vercel's PR preview UI polish is slightly slicker out of the box. Migration remains trivial because output is standard static HTML/CSS in `dist/` with zero platform-specific adapters.

## Alternatives Considered

- **Vercel:** Excellent Astro DX and PR previews, but less advantageous for a 100% static site due to Hobby plan bandwidth caps and non-commercial terms.
- **GitHub Pages:** Free and simple, but lacks built-in per-PR preview URLs out of the box.
