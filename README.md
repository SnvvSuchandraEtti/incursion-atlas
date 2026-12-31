# Avengers: Doomsday Ready (`incursion-atlas`)

**Type:** Full-Stack Web App · Next.js App Router / React / Static Export

Independent Marvel fan watch guide live at **[avengers-doomsday-ready.vercel.app](https://avengers-doomsday-ready.vercel.app/)**. The Next.js App Router renders the homepage, arcade, watch guide, regional ticket finder, and **36 individual title pages** (across a 59-title roadmap verified by `npm test`). Existing *Incursion Atlas* bookmarks continue to open on the original domain.

| Desktop Preview | Mobile Preview |
| :---: | :---: |
| ![Avengers: Doomsday Ready desktop preview](assets/assemble-hero.webp) | <img src="assets/assemble-mobile.webp" alt="Mobile preview" width="240" /> |

## Architecture

```mermaid
flowchart LR
    Data["src/data.mjs · src/settings.mjs · src/media.mjs\n(59-title roadmap · regions · links)"] --> App["Next.js App Router (app/)\nHome · Watch Guide · Tickets · 36 Title Pages"]
    Games["lib/games/\n(2048 · Memory — MIT Licensed)"] --> Arcade["components/Arcade.jsx"]
    App --> Out["Static Export (out/)\nHosted on Vercel"]
    Tests["node --test\n(21 automated checks)"] -. validates .-> Data
    Tests -. validates .-> Games
```

## Run Locally

Use **Node.js 24**:

```bash
npm ci
npm run dev
```

For a tested production preview:

```bash
npm test
npm run build
npm start
```

Open `http://127.0.0.1:4173/`. The production build exports static pages to `out/`.

## Verified Test Suite

`npm test` runs **21 Node test-runner checks** (`21/21 passing`) validating catalog IDs, regional release cutoffs, watch budget planning, watchlist scheduling, 2048 logic, and memory game state transitions.

## Update the Guide

- Next.js routes live in `app/`.
- Film catalogue, character profiles, timeline, and trailer playlist live in `src/data.mjs`.
- Regional release dates and time zones live in `src/settings.mjs`.
- Movie-specific IMDb, India availability, and booking links live in `src/media.mjs`.
- Keep title IDs stable so existing watchlists continue to work. Each domain keeps its own browser storage.
- Artwork and social cards live in `assets/`. The arcade includes two MIT-licensed games (`lib/games/`, `components/Arcade.jsx`) with local attribution and license texts.
- See `docs/sources.md` and `docs/reference-audit.md` for the catalogue and original reference study. Historical documents in `docs/` describe the original Incursion Atlas release.

> **Fan Project Notice:** Independent fan-made watch guide — not affiliated with Marvel Studios, Disney, or any ticketing partner.
