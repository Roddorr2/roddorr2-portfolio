# Roadmap, Milestones, DoR & DoD

## 1. Milestones

| Milestone                      | Focus                          | Key Deliverables                                                                                                             | Status      |
| ------------------------------ | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
| **M0 — Discovery**             | Goals, personas, scope, stack  | Vision, FR/NFR, stack locked (Astro + TS + Tailwind + Playwright + LHCI)                                                     | Completed   |
| **M1 — Design & Architecture** | System structure, ADRs, tokens | Architecture overview, ADR-001 to ADR-005, design tokens, wireframe notes                                                    | Completed   |
| **M2 — MVP Core**              | Site skeleton & primary routes | Base layout, nav/footer, SEO/OG, Home, Projects index, About, Contact, CV placeholder                                        | In Progress |
| **M3 — Case Studies**          | Technical depth                | Typed MDX collection + 4 case studies (StockPulse, Folium, Dental Caries App, DSP Audio Engine)                              | Planned     |
| **M4 — Quality Gates**         | Automated verification         | Playwright E2E, `@axe-core/playwright` (WCAG 2.1 AA), Lighthouse CI (`>= 95`) wired into CI                                  | Planned     |
| **M5 — Launch (`v0.1.0`)**     | Release & deployment           | Cloudflare Pages live preview/prod, polished README with badges, `CHANGELOG.md`, `v0.1.0` tag, tracked `TODO(content)` issue | Planned     |
| **M6 — Iteration (`v0.2.0+`)** | Post-MVP enhancements          | English localization (`/en/`), real content replacement, optional blog, optional dark mode                                   | Backlog     |

## 2. Definition of Ready (DoR)

A task or story is ready to start when:

- [ ] Tracked as a GitHub Issue referencing an `FR-xx` / `NFR-xx` / `US-xx` identifier.
- [ ] Acceptance criteria are explicit and testable (Given/When/Then or measurable thresholds).
- [ ] Scope boundaries and dependencies are clear; any missing personal content is explicitly flagged as `TODO(content)` rather than blocking engineering work.
- [ ] Any new npm dependency has a written justification.

## 3. Definition of Done (DoD)

A change is done and eligible for merge to `main` only when:

- [ ] PR reviewed against `.github/pull_request_template.md` checklist and linked to its issue (`Closes #<n>`).
- [ ] `npm run lint`, `npm run format:check`, and `npm run check` (`astro check`) pass with **zero errors**.
- [ ] `npm run build` succeeds cleanly with static output in `dist/`.
- [ ] Playwright E2E tests pass with zero console/page errors and `@axe-core/playwright` reports **zero serious/critical** WCAG 2.1 AA violations.
- [ ] Lighthouse CI passes with **no regression** (`>= 95` in Performance, Accessibility, Best Practices, SEO).
- [ ] Relevant `docs/` (including Traceability Matrix) and `CHANGELOG.md` are updated.
- [ ] Cloudflare Pages preview deployment is verified visually and functionally (once remote hosting is linked).
