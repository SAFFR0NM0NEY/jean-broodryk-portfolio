# Production releases — 9 December 2026

Live URL: **https://jean-broodryk-portfolio.web.app**

Current release: **V1.1**, Hosting version `543a6adbb3317ab2`. The initial-release record below is retained for traceability; current asset and acceptance details appear in the V1.1 section.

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

## V1.1 approved asset integration

Owner approved `public/Jean_Louis_Broodryk_Public_CV.pdf` and the public email `broodrykjl@gmail.com`. The unchanged PDF is configured for download from CV and Home while the web-based CV remains available. Contact retains existing profiles and adds the approved mailto link. The owner declined a photograph; no placeholder is shown.

Approved SHA-256: `6887590dfbff3230d4e3ff8ce297712caa235823e4268eadf6fbd27ae41c991a`.

Independent review covered all 12 pages (rendered and extracted), metadata, link annotations and the embedded Content Credentials provenance attachment. No national identity number, residential address, date of birth, personal telephone number or private reference contacts were found. Source and built PDFs match the approved hash; no master Word document, certificate or other private file was added. Validation passed: lint, TypeScript, 49 unit/component tests, production build and 12 desktop/mobile browser checks, including the downloaded PDF checksum and mailto destination. Firebase configuration is unchanged.

| V1.1 release item | Verified value |
| --- | --- |
| Deployed source commit | `3e622a83681d73b0d9ce08c5deca3905bebb788f` |
| Pre-deployment CI | [Validate portfolio #3 — passed](https://github.com/SAFFR0NM0NEY/jean-broodryk-portfolio/actions/runs/48340320661) |
| Hosting version | `543a6adbb3317ab2` |
| Live release ID | `1796831211220000` |
| API release time | `2026-12-09T15:46:51.220Z` |
| Public CV URL | https://jean-broodryk-portfolio.web.app/Jean_Louis_Broodryk_Public_CV.pdf |
| Billing after deployment | Disabled; Spark retained |

Live desktop and mobile browser acceptance passed the actual downloaded PDF and HTTP response SHA-256, approved mailto destination, all nine navigation routes, 18 project detail pages, category filtering, nested refresh, all 14 certifications and responsive widths. No runtime errors or photograph placeholders were found. The web CV remains intact. Local evidence is in ignored `test-results/live-v1.1/acceptance.json`, with CV/contact desktop/mobile screenshots beside it. The final follow-up commit records verified release documentation only and does not require another deployment.

## Remaining items

No implementation blockers. Project screenshots and additional verification/demo URLs remain optional and unset; the photograph is disabled by owner choice. The SPA retains generic static social previews for crawlers that do not execute JavaScript. No custom domain was purchased or configured.
