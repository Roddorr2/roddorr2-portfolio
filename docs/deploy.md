# Deployment & Release Notes

## Cloudflare Setup (Workers Static Assets / Pages)

`wrangler.jsonc` serves the static `dist/` directory (including `404.html`) directly on Cloudflare Workers & Pages:

| Setting           | Value                                                        |
| ----------------- | ------------------------------------------------------------ |
| Production branch | `main`                                                       |
| Build command     | `npm run build`                                              |
| Deploy command    | `npx wrangler deploy` (Workers) or `dist` output dir (Pages) |
| Node.js version   | `NODE_VERSION=24` (Astro 7 needs `>=22`)                     |

### Environment Variables (Production & Preview)

Personal links and repo URLs are intentionally kept out of tracked source code. Configure them in Cloudflare Pages (see `.env.example`):

- `NODE_VERSION=24`
- `ASTRO_TELEMETRY_DISABLED=1`
- `PUBLIC_SITE_URL` (`https://roddorr2-portfolio.pages.dev` or custom domain)
- `PUBLIC_AUTHOR_NAME`
- `PUBLIC_CONTACT_EMAIL`
- `PUBLIC_GITHUB_URL`
- `PUBLIC_LINKEDIN_URL`
- `PUBLIC_LOCATION_AVAILABILITY`
- `PUBLIC_STOCKPULSE_REPO_URL`, `PUBLIC_FOLIUM_REPO_URL`, `PUBLIC_DENTAL_CARIES_REPO_URL`, `PUBLIC_DSP_REPO_URL`
- Optional: `PUBLIC_AVAILABILITY_STATUS`, `PUBLIC_WORK_MODALITY`, `PUBLIC_RESPONSE_TIME`, `PUBLIC_CREDIT_SCORING_URL`

## Release Process

- Short-lived branches (`feat/...`, `fix/...`, `refactor/...`) merged into `main` with Conventional Commits (`commitlint` + Husky).
- CI must pass before merge: lint, Prettier, `astro check`, build, Playwright E2E + axe-core (Desktop Chrome, Mobile Chrome, Mobile WebKit), and Mobile Lighthouse CI (`>= 95` across all categories, `CLS <= 0.01`).
- Tag releases with SemVer (`v0.1.0`, etc.) and update `CHANGELOG.md`.
