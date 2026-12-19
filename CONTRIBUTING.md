# Contributing

This repository follows a disciplined, trunk-based SDLC so every change is traceable, tested, and reviewable.

## Workflow

1. **Track work in an Issue first.** Each issue references the relevant Functional Requirement (`FR-xx`) or User Story (`US-xx`) and includes explicit acceptance criteria.
2. **Branch from `main`.** Use short-lived branches with one of these prefixes:
   - `feat/<short-slug>` — new user-facing capability
   - `fix/<short-slug>` — bug fix
   - `docs/<short-slug>` — documentation or ADR updates
   - `test/<short-slug>` — automated test additions/updates
   - `chore/<short-slug>` — tooling, CI, dependencies, maintenance
3. **Follow Conventional Commits.** Enforced via `commitlint`:
   - `feat(projects): add StockPulse case study`
   - `fix(a11y): add focus ring to skip link`
   - `docs(adr): add ADR-005 Cloudflare Pages hosting decision`
4. **Open a PR against `main`.** Reference the issue (`Closes #<n>`), complete the PR checklist, and justify any new dependency.
5. **Merge only on green CI.** Never disable lint rules, type checks, or tests to bypass a failure.

## Local Checks

```bash
npm run lint
npm run format:check
npm run check
npm run build
npm run test:e2e
```
