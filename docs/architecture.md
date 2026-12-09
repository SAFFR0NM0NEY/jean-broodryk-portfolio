# Architectural decisions

## Application and content

React with strict TypeScript and Vite provides a small client-side application. React Router declarative routing supplies readable URLs, active navigation and a shared shell without server infrastructure. Future Firebase Hosting must rewrite non-asset requests to `index.html`.

`src/data/portfolio.ts` holds approved identity and typed route metadata. Shared placeholders avoid inventing professional content. Add dedicated content modules and views as reviewed content requires them. No state library or CMS abstraction is needed.

Phase 2 adds typed experience entries with explicit concurrent/current-employment/previous-employment groups and structured About sections. Dedicated Home, About and Experience views use these modules; other routes retain shared placeholders. PageHeader standardises section introductions. A simple editorial layout and dated experience rows keep longer content readable without new dependencies. Approved profile links live in the shared footer.

## Visual system and accessibility

CSS custom properties define the verified palette and spacing scale. Container, stack, panel and action primitives support reuse. Inter is first in a local system font stack; no external font request is needed. The approved name and title provide the identity.

Semantic landmarks, a skip link, visible focus, one primary heading per route, active links and a mobile disclosure button establish baseline accessibility. Route changes update the title and focus main content. Escape closes the mobile menu and returns focus to its button. No animation is introduced. This foundation does not replace a full accessibility audit.

## Validation and delivery

Vitest and React Testing Library test route rendering and interaction. Playwright tests the production build in desktop and mobile Chromium. CI validates pushes to main and pull requests with read-only permissions. Node 24 and the npm lockfile align local and CI installations.

No Firebase tooling is installed because hosting is outside this phase. No license is assumed; the owner can select one later. Package `private: true` prevents accidental npm publication and does not change GitHub repository visibility.
