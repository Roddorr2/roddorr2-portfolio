# ADR-002: No Backend — Static-Only Delivery

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

Recruiters need to download a CV and reach out quickly. Contact forms typically introduce backend endpoints, SMTP/third-party form services, spam protection (CAPTCHA), secrets management, and failure modes.

## Decision

Keep the portfolio **100% static with no backend**. Handle contact via direct `mailto:`, GitHub, and LinkedIn links, and serve the CV as a static PDF in `/public/cv.pdf`.

## Consequences

- **Positive:** Zero server maintenance, zero secrets in CI/CD, zero cold starts, reduced attack surface, and trivial static verification in Playwright (HTTP 200 + `application/pdf` check).
- **Negative:** No built-in server-side contact form submission or server-side analytics (acceptable; recruiters generally prefer direct email or LinkedIn anyway).

## Alternatives Considered

- **Serverless contact API (Cloudflare Workers + Resend/Turnstile):** Over-engineered for MVP; introduces API keys, rate limiting, and external service dependencies.
- **Third-party form SaaS (Formspree):** Adds external dependency and potential delivery breakage without improving recruiter UX.
