# Release, Versioning & Deployment Notes

## 1. Versioning & Changelog Policy

- Follows **Semantic Versioning 2.0.0** (`MAJOR.MINOR.PATCH`).
- MVP ships as **`v0.1.0`** (initial public portfolio in Spanish with core quality gates).
- `CHANGELOG.md` follows **Keep a Changelog 1.1.0** (`Added`, `Changed`, `Fixed`, `Removed`). Every user-visible or process-visible PR updates `[Unreleased]`, which is promoted to a dated version heading on release.

## 2. Cloudflare Pages Deployment Configuration (ADR-005)

Connect the GitHub repository (`roddorr-portfolio`) in **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git** with:

| Setting                    | Value                                                                                                                            |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Production branch**      | `main`                                                                                                                           |
| **Framework preset**       | `Astro`                                                                                                                          |
| **Build command**          | `npm run build`                                                                                                                  |
| **Build output directory** | `dist`                                                                                                                           |
| **Environment variable**   | `NODE_VERSION = 24`                                                                                                              |
| **Environment variable**   | `ASTRO_TELEMETRY_DISABLED = 1`                                                                                                   |
| **Environment variables**  | `PUBLIC_AUTHOR_NAME`, `PUBLIC_CONTACT_EMAIL`, `PUBLIC_GITHUB_URL`, `PUBLIC_LINKEDIN_URL`, `PUBLIC_SITE_URL` (see `.env.example`) |
| **Preview deployments**    | Enabled for all non-production branches / Pull Requests                                                                          |

> **Important:** Astro `7.5.2` requires Node `>= 22.23.4`. Setting `NODE_VERSION=24` in Cloudflare Pages prevents build failures caused by older default Cloudflare build images.

## 3. Release Checklist (`v0.1.0`)

1. Confirm all `v0.1.0` requirements and traceability matrix rows are verified green.
2. Confirm `npm run lint`, `npm run format:check`, `npm run check`, `npm run build`, `npm run test:e2e`, and `npm run lhci` pass locally and in GitHub Actions.
3. Move `[Unreleased]` entries in `CHANGELOG.md` under `## [0.1.0] - YYYY-MM-DD`.
4. Create annotated tag: `git tag -a v0.1.0 -m "Release v0.1.0 — Portfolio MVP"`.
5. Push `main` and tags (`git push origin main --tags`), verify Cloudflare Pages production deploy, and ensure the consolidated `TODO(content)` tracking issue is open on GitHub.
