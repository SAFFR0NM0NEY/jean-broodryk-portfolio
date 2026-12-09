# Jean Louis Broodryk — Professional Digital Portfolio

A responsive portfolio for a Software Engineer & Cloud Professional, intended for employers, recruiters, freelance clients and business partners. Home, About and Professional Experience contain owner-supplied public content. Other sections remain honest development placeholders.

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
src/pages/        Route views and placeholders
src/styles/       Design tokens and layout primitives
src/data/         Typed, approved public content
src/utils/        Reserved shared utilities
src/assets/       Reserved approved assets
src/tests/        Unit and interaction tests
tests/e2e/        Production-build browser checks
docs/             Requirements, decisions and progress
.github/          Continuous integration
```

React, TypeScript, Vite, React Router and standard CSS keep the application straightforward. Maintain public content in structured TypeScript modules, beginning with `src/data/portfolio.ts`. No backend, database or authentication is needed.

## Navigation

Home (`/`), About (`/about`), Professional Experience (`/experience`), Projects (`/projects`), Technical Expertise (`/expertise`), Certifications (`/certifications`), Education (`/education`), CV (`/cv`) and Contact (`/contact`). Unknown routes provide a return-home link.

## Public content and hosting

Add only owner-reviewed public content. Exclude identity documents, private contact records, confidential evidence, client data, proprietary source code, secrets, private certificates and the master CV. CV downloads and contact options await review.

Firebase Hosting is planned for a later phase. No resources, deployment configuration or deployment have been created. Future hosting must configure SPA fallback to `index.html` for direct routes.

See [requirements](docs/requirements.md), [architecture](docs/architecture.md) and [progress](docs/progress.md). The owner authorised local Phase 1 and Phase 2 commits. Remote pushes and publication still await review.
