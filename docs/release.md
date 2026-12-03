# Incursion Atlas · Launch report

**Public site** https://incursion-atlas.vercel.app/  
**Production deployment** dpl_DVBHx7CQcTn6mTXKRAro1xnDpM4m  
**Verified** 2 December 2026

## Product and verification

Incursion Atlas is an independent watch guide for Marvel fans. The release includes 36 title dossiers and 46 unique story connections. Eight titles carry the editorial Essential priority. The guide contains 17 character profiles, 11 story checkpoints, four official video links, three dated news updates and 12 quiz questions. Visitors can start in a searchable graph or a text guide, follow an explained connection, mark a title watched, plan a marathon, and download their readiness score. Release countdowns cover India, the UK and the US.

| Area | Measured or observed result |
|---|---|
| Production | Vercel reported READY and assigned the production alias. An independent cloud browser opened the public homepage without a sign-in prompt. |
| File delivery | All 61 public build files returned HTTP 200 and matched local bytes before the final layout adjustment. The final release changed the homepage stylesheet link and one CSS rule. Its public mobile render confirmed the new 844 px minimum height. See production-files.json for the file-check snapshot. |
| App tests | Node.js v24.22.3 passed 11 tests covering catalog integrity, timezone boundaries, post-release countdown, quiz scoring, readiness bounds, planner constraints and overflow. The production build succeeded. |
| Watchlist | Marked Infinity War watched on the live site, refreshed the dossier and verified the persisted undo control. The progress screen reported 1 of 36 watched. |
| Graph and mobile navigation | Opening the atlas showed 36 titles. Searching Loki returned six. At 390 px the navigation menu opened the atlas and both zoom buttons responded. |
| Planner | A one-day, two-hour budget produced a 1h 44m schedule plus an explicit list of titles outside the budget. |
| Archive and sharing | All five archive tabs displayed their corresponding sections. An Easy quiz completed at 4/4 and its shared link displayed the same result. The live progress page downloaded the PNG in screenshots/readiness-example.png. |
| Prediction | A browser saved a team and an advantage, retained both after refresh and removed the pick. This is personal speculation, with no public vote counter. |
| Responsive | The eight principal app routes rendered at 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels. Across 56 route/width combinations, none had horizontal document overflow. Actual production screenshots are included. |
| Performance | At 390 × 844, the first synthetic sample reported layout shift 0.277, attributed chiefly to the footer. After reserving the homepage viewport, the repeat sample reported layout shift 0, LCP 140 ms and DOM ready 178 ms. These are individual hosted-browser observations. Field Core Web Vitals, INP, throttled handset performance and Lighthouse scores remain unmeasured. |
| Delivery size | The uncompressed CSS and JavaScript source modules total about 132 KB. The complete artwork and font set totals about 590 KB, including a separate social JPEG. The mobile hero is 31,470 bytes. |
| Security and privacy | Direct HTTPS responses confirmed CSP, frame denial, nosniff and the JavaScript MIME type. Application data accepts fixed title IDs and enumerated prediction choices. Text records render with DOM text APIs. Static templates use project-owned strings. External links open on HTTPS. The shipped code needs no private keys, accounts, writable public database or third-party analytics scripts. |
| Accessibility | Keyboard-accessible nav, native dialog, labelled inputs, a text alternative to the graph, visible focus and reduced-motion styles are implemented. A comprehensive screen-reader audit, multi-browser certification and physical touch testing remain outstanding. |

## Differences from the reference

LetsCinema offers a broader 59-title inventory. Incursion Atlas focuses on a curated path with 36 titles, explained graph relationships, character search and permanent crawlable dossier pages. Its scheduler respects viewing hours and identifies what cannot fit. Its anonymous progress tracker feeds a shareable readiness score, and the archive separates canon, source announcements and speculation.

## Handoff and outstanding work

The GitHub connector reported no repository installation. The dedicated repository could not be created or pushed under the current authorization. The source ZIP contains the working tree, build configuration, local Git history as a portable bundle, GitHub Actions checks and launch materials. Automated Git-connected deployments and remote CI have not run. The editable Figma and Canva links are in design.md.

No paid subscription, new database or domain was purchased. The reference audit and platform comparison document the technical and cost decisions. Progress stays in one browser. Community polls, cross-device accounts, PostHog tracking, automatic news updates, individual licensed film posters and a full chronological watch order are outside this release. The curated trailers open official destinations. Current regional streaming options are accessible through India lookup links. No social posts were sent.

## Documentation map

- README.md: running, building, maintaining and rolling back the project.
- docs/reference-audit.md: direct observations, confirmed implementation and unknowns.
- docs/platforms.md: platform comparison, graph choice, free-tier considerations and illustrative traffic calculations.
- docs/database.md: editorial records, local storage and prediction validation.
- docs/sources.md: source links, asset provenance and attribution.
- docs/design.md: design system direction and editable design links.
- docs/launch.md: X and Reddit launch copy, image descriptions and score-card example.
- docs/screenshots/: actual public homepage on desktop and mobile, atlas, and a downloaded score card.
