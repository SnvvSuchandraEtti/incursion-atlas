<p align="center">
  <img src="assets/hero-banner.svg" alt="Avengers: Doomsday Ready — Independent Marvel Fan Guide" width="100%" />
</p>

<p align="center">
  <a href="https://avengers-doomsday-ready.vercel.app/"><img src="https://img.shields.io/badge/Live%20Site-avengers--doomsday--ready.vercel.app-22c55e?style=for-the-badge" alt="Live Site" /></a>
  <img src="https://img.shields.io/badge/Tests-21%2F21%20Passing-eab308?style=for-the-badge" alt="Tests Passing" />
  <img src="https://img.shields.io/badge/Stack-Next.js%20%2B%20Static%20Export-111827?style=for-the-badge" alt="Stack" />
</p>

---

## What It Is

**Avengers: Doomsday Ready** (`incursion-atlas`) is an independent Marvel fan watch guide live at **[avengers-doomsday-ready.vercel.app](https://avengers-doomsday-ready.vercel.app/)**. It helps viewers prepare with structured watch paths, regional release dates and time zones, ticket links, and a built-in two-game arcade.

> **Fan Project Notice:** Independent fan-made guide — not affiliated with Marvel Studios, Disney, or any ticketing partner.

## Visual Showcase (Repo Assets)

| Desktop Experience | Mobile View |
| :---: | :---: |
| ![Desktop hero preview](assets/assemble-hero.webp) | <img src="assets/assemble-mobile.webp" alt="Mobile preview" width="240" /> |

| Classic Avengers | Feature View 1 | Feature View 2 |
| :---: | :---: | :---: |
| ![Classic Avengers](assets/classic-avengers.webp) | ![Feature 1](assets/feature-1.webp) | ![Feature 2](assets/feature-2.webp) |

## What It Has

- **36 Individual Title Pages** inside a **59-title roadmap** (`src/data.mjs`, validated by automated tests).
- **Regional Release &amp; Booking Data** (`src/settings.mjs`, `src/media.mjs`): timezone-exact cutoffs, India availability, IMDb links, and booking links.
- **Two MIT-Licensed Arcade Games** (`lib/games/`, `components/Arcade.jsx`): 2048 and Memory with local attribution and license texts.
- **Automated Test Suite (`npm test`):** **21/21 passing** Node test-runner checks covering catalog integrity, regional midnight rollovers, watch budget scheduling, and arcade game mechanics.

## How It Works

```mermaid
flowchart LR
    Data["src/data.mjs · settings.mjs · media.mjs\n(59-Title Roadmap · Regions · Links)"] --> App["Next.js App Router (app/)\nHome · Watch Guide · Tickets · 36 Pages"]
    Games["lib/games/\n(2048 · Memory — MIT)"] --> Arcade["components/Arcade.jsx"]
    App --> Out["Static Export (out/)\nDeployed on Vercel"]
    Tests["node --test\n(21/21 Passing)"] -. validates .-> Data
    Tests -. validates .-> Games
```

## Run Locally

Use **Node.js 24**:

```bash
npm ci
npm run dev
```

Run tests, build, and preview production export (`out/`):

```bash
npm test
npm run build
npm start
```

Open `http://127.0.0.1:4173/`. See `docs/sources.md` and `docs/reference-audit.md` for catalogue sources and original reference study.
