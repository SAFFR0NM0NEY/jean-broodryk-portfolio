# Production release — 9 December 2026

Live URL: **https://jean-broodryk-portfolio.web.app**

| Item | Verified value |
| --- | --- |
| Firebase project ID | `jean-broodryk-portfolio` |
| Display name | Jean Broodryk Portfolio |
| Hosting site | `jean-broodryk-portfolio` — default site |
| Plan | Spark; Cloud Billing API reports `billingEnabled: false` |
| Ownership | Authenticated CLI account has `roles/owner` on this project |
| CLI | Firebase CLI 15.19.1 |
| Deployed source | `cc458df5cc1aacedfaa71e9102019dc21b78e310` |
| Hosting version | `1c60e18e7ec3ce6f` |
| Live release ID | `1796821446321000` |
| API release time | `2026-12-09T13:04:06.321Z` |

Created one dedicated project after inspecting existing project IDs. No existing project was modified. No billing account was linked or upgraded, no Analytics or Firebase application was configured, and no database, Authentication, Storage, Functions or App Hosting service was introduced. Existing `firebase.json` was preserved. No credentials or personal account details are stored in this repository.

## Build and deployment

The source tree was clean and synchronised with the accepted GitHub commit. `npm ci` installed locked dependencies (zero reported vulnerabilities); `npm run build` passed TypeScript and Vite production compilation. The build contained only HTML, CSS, JavaScript, favicon and robots files, with no private documents or additional assets. Deployment used:

```sh
firebase deploy --only hosting --project jean-broodryk-portfolio --non-interactive --json
```

No project alias file is required: the destination is explicit. For future owner-authorised releases, build and validate the approved source first and keep the same explicit project ID and Hosting-only scope. Do not run broad deployment commands or enable paid services.

## Live acceptance

Playwright checked the actual HTTPS origin in desktop Chromium and mobile Pixel 7 emulation. All nine principal routes, all 18 project details, category counts (10/7/1), all 14 certifications, nested direct loads and browser refreshes passed. Navigation, filtering, responsive widths, metadata updates and absent optional download/image controls passed. No first-party HTTP errors or browser runtime errors were observed. Live homepage screenshots were visually inspected in both layouts.

All five deployed files matched the clean production build byte-for-byte. The favicon, robots file and hashed CSS/JavaScript loaded successfully. Live responses include `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` and Firebase HSTS. Hashed assets use immutable caching. `/index.html` uses `no-cache`; `/` and rewritten routes currently use Firebase's `max-age=3600` default under the preserved configuration.

Professional link destinations match the approved records. GitHub and Torvanta Global returned HTTP 200. LinkedIn returned its automated-access restriction (HTTP 999); its owner-approved URL remains in place without claiming an automated availability check.

Local evidence is ignored by Git: `test-results/live/acceptance.json` and `test-results/live/<page>-desktop.png` / `<page>-mobile.png`. The accepted application was deployed without source changes; the subsequent Git commit updates documentation only, so no second deployment is necessary.

## Remaining items

No release blockers. Photographs, project screenshots, corporate CV PDF, additional verification/demo URLs and email remain optional and unset. The accepted SPA retains generic static social previews for crawlers that do not execute JavaScript. No custom domain was purchased or configured.
