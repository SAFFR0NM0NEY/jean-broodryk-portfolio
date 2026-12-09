# Publication readiness — 9 December 2026

Historical preparation review. The owner approved all 18 project descriptions in Phase 7A, GitHub publication completed, and Phase 7B deployed the accepted implementation to [the live portfolio](https://jean-broodryk-portfolio.web.app). See [current deployment details](deployment.md). The pending approvals and local-only hosting statements below describe the earlier review stage, not current blockers.

## Ready locally

All nine pages, 18 project records and 14 certifications remain functional. Profile photograph, corporate CV PDF, project screenshots/captions, certification verification URLs, contact email and live/demo links are optional typed fields. Unset assets produce no image containers or download/demo controls. Only supplied approved links are present; no documents or photographs were copied or generated.

Default HTML includes the site title/description, Open Graph and summary-card metadata, theme colour and local SVG favicon. Browser navigation updates page/project titles and descriptions, including social tags. Unknown routes receive `noindex, follow`; known routes and `robots.txt` allow indexing. This prepares a public release and does not restrict access to unpublished content. No production URL, canonical, sitemap or social image URL has been invented.

This remains a client-rendered SPA. Social crawlers that do not execute JavaScript receive the generic portfolio metadata, not project-specific previews. Server-rendered per-route previews are optional future work, not a launch prerequisite. A production URL can be added for canonical/social URLs and a sitemap after a hosting destination is approved.

## Privacy review and history

Reviewed the proposed source and build, the file inventory and all 67 unique historical blobs across `a87caaa`, `fb52951` and `6132ad6`. Pattern checks covered private keys, credential-shaped values/provider tokens, email addresses, private identifier patterns, local user paths and excluded project names. Reviewed the supplied professional records for operational information, proprietary source and unsupported claims. No sensitive document/image assets, environment files, secrets, private contact information, excluded names or copied application source were found in this review. The three commits use GitHub noreply author/committer email addresses. Generated local screenshots, dependency files and build outputs remain ignored by Git.

Professional claims remain owner-supplied: recorded credential validity is not provider verification, academic application status is pending, development competencies are qualified, trading performance is not verified, and client delivery is owner-reported. Unspecified development status remains unrecorded rather than invented.

Owner publication approval is still needed for these project names and descriptions:

- Optiform Nutrition
- CorePOS
- The Supplement Hub
- MediRite Returns Automation
- Client Website Template
- Torvanta Global Website
- LD Lalla Graphic Designs
- ITCA Data Capture

These entries are in `src/data/projects.ts`, the compiled bundle and unpublished commit `6132ad6`. Institutional work is also described in the approved employment record from `fb52951`. Approval must cover public source as well as the rendered site. If the owner withholds any information, remove it from the proposed release and review all affected historical blobs before pushing. Current-file deletion alone does not remove Git history. History rewriting requires further owner approval; none was performed. No other mandatory removal was identified.

The four approved project repository URLs and corporate website responded to read-only checks. LinkedIn could not be checked with the available automated web tool; the owner-supplied URL is retained without claiming verification.

## Firebase Hosting

`firebase.json` contains Hosting only: `dist` output, SPA fallback to `/index.html`, asset caching and basic response headers. Configuration follows the [Firebase Hosting configuration reference](https://firebase.google.com/docs/hosting/full-config). No `.firebaserc`, site/target binding, credentials, Firebase SDK, database, authentication, Functions or connection to another environment was added. No CLI login, project selection, resource creation or deployment was performed. Hosting behavior is configuration-reviewed and tested structurally, not verified against a live Firebase environment.

After separate deployment authorisation, select a dedicated portfolio Hosting project and build with `npm ci` and `npm run build`. The owner must approve the exact project/destination before any binding or deployment. A custom domain is optional; none is required to finish the local preparation.

## Remaining owner inputs

Essential: approve or revise the eight entries above for public source/site publication; separately authorise the remote push and, when ready, the dedicated Firebase project/destination and deployment. There are no code/build blockers.

Optional: approved photograph with alt text, traditional corporate CV PDF, approved project screenshots with alt text/captions, official credential verification URLs, approved contact email and additional approved live/demo URLs. None is necessary for a usable first release. Until provided, the web CV and existing profile links remain available.

## Validation

ESLint, TypeScript, 46 unit/component tests, 10 desktop/mobile Playwright checks and the production build pass. Existing route/count/filter/date tests remain in place; new checks cover route metadata, optional portrait rendering, static Hosting configuration, favicon and robots responses. Desktop/mobile screenshots for all pages and tablet checks for core layouts were reviewed without a redesign. Review images are under ignored `test-results/`, including `publication-review-desktop.png` and `publication-review-mobile.png`.
