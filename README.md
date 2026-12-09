# Jean Louis Broodryk — Professional Digital Portfolio

A responsive portfolio for a Software Engineer & Cloud Professional, intended for employers, recruiters, freelance clients and business partners. All nine sections contain owner-supplied professional content. The 18-project inventory remains local for publication review.

## Development

Use Node.js 24 and npm 11. On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Use `npm ci` and the lockfile for reproducible dependencies.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint, zero warnings |
| `npm run typecheck` | Application and tooling type checks |
| `npm test` | Vitest and React Testing Library |
| `npm run test:watch` | Unit tests in watch mode |
| `npm run build` | Type check and production output in `dist/` |
| `npm run preview` | Serve production build locally |
| `npm run validate` | Lint, types, unit tests and build |
| `npm run test:e2e` | Desktop and mobile Chromium tests |

Before browser testing, run `npm run build` and `npx playwright install chromium`. CI runs validation and installs Chromium with Linux dependencies for browser tests; it does not deploy.

## Structure

```text
src/components/   Shared shell and navigation
src/pages/        Professional content and project detail views
src/styles/       Design tokens and layout primitives
src/data/         Typed, approved public content
src/utils/        Calendar date formatting and credential validity
src/assets/       Reserved approved assets
src/tests/        Unit and interaction tests
tests/e2e/        Production-build browser checks
docs/             Requirements, decisions and progress
.github/          Continuous integration
```

React, TypeScript, Vite, React Router and standard CSS keep the application straightforward. Maintain public content in structured TypeScript modules, beginning with `src/data/portfolio.ts`. No backend, database or authentication is needed.

## Navigation

Home (`/`), About (`/about`), Professional Experience (`/experience`), Projects (`/projects`), Technical Expertise (`/expertise`), Certifications (`/certifications`), Education (`/education`), CV (`/cv`) and Contact (`/contact`). Project details use `/projects/:slug`; category filters persist in the URL. Unknown routes provide a return-home link.

## Public content and hosting

Add only owner-reviewed public content. Exclude identity documents, private contact records, confidential evidence, client data, proprietary source code, secrets, private certificates and the master CV. Client/employer project names and descriptions await publication approval. Only four approved project repositories and the corporate public website are linked.

Content lives in `src/data/`. Certification validity uses recorded ISO expiry dates, inclusive of the expiry day in South Africa; provider verification remains separate and optional. Add only supplied official verification URLs. No certificate PDFs or project screenshots are included. The web CV is available; its optional PDF configuration in `src/data/contact.ts` must remain unset until the owner supplies an approved traditional corporate CV asset. An optional approved email can be added there as well.

Local `firebase.json` prepares static Firebase Hosting from `dist/` with SPA fallback to `index.html`. No live project is selected, no Firebase resources exist for this task and nothing has been deployed. Read the [publication readiness review](docs/publication-readiness.md) for remaining approvals, asset settings, metadata limitations and hosting preparation.

See [requirements](docs/requirements.md), [architecture](docs/architecture.md) and [progress](docs/progress.md). Local implementation commits are authorised through Phases 5–6. Remote pushes and publication still await review.
