# Jean Louis Broodryk — Professional Digital Portfolio

Live portfolio: **[jean-broodryk-portfolio.web.app](https://jean-broodryk-portfolio.web.app)**

A responsive portfolio for a Software Engineer & Cloud Professional, intended for employers, recruiters, freelance clients and business partners. All nine sections and all 18 project descriptions are approved for public release.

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

Add only owner-reviewed public content. Exclude identity documents, private contact records, confidential evidence, client data, proprietary source code, secrets, private certificates and the master CV. All existing project names and descriptions were approved in Phase 7A; this does not authorise confidential client or employer records. Only four approved project repositories and the corporate public website are linked.

Content lives in `src/data/`. Certification validity uses recorded ISO expiry dates, inclusive of the expiry day in South Africa; provider verification remains separate and optional. Add only supplied official verification URLs. No certificate PDFs or project screenshots are included. The web CV is preserved, and the owner-approved [public corporate CV](public/Jean_Louis_Broodryk_Public_CV.pdf) is available through the existing contact/CV configuration. Its SHA-256 is `6887590dfbff3230d4e3ff8ce297712caa235823e4268eadf6fbd27ae41c991a`; do not alter the approved PDF. The approved public email is `broodrykjl@gmail.com`. The owner declined a photograph, so photograph support remains disabled.

`firebase.json` serves the Vite `dist/` build through static Firebase Hosting with SPA fallback to `index.html`. The first release is live on the dedicated `jean-broodryk-portfolio` project, on the no-cost Spark plan with billing disabled. No backend services or Analytics were enabled. See [deployment details](docs/deployment.md) for release identity, verified behavior and the explicit Hosting-only command. The earlier [publication readiness review](docs/publication-readiness.md) records asset settings and metadata limitations.

See [requirements](docs/requirements.md), [architecture](docs/architecture.md) and [progress](docs/progress.md). Phase 7A authorised GitHub publication; Phase 7B authorised the dedicated Spark Hosting release and deployment documentation. Future changes must continue to respect public-content and no-paid-services restrictions.
