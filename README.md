# Avengers: Doomsday Ready

Independent Marvel fan guide at https://avengers-doomsday-ready.vercel.app/. The Next.js App Router renders the homepage, arcade, watch guide, regional ticket finder, and 36 individual title pages. Existing Incursion Atlas bookmarks continue to open on the original domain.

## Run locally

Use Node.js 24. Run `npm ci`, then `npm run dev`. For a production preview, run `npm test`, `npm run build`, and `npm start`; open http://127.0.0.1:4173/. The production build exports static pages to `out/`.

## Update the guide

The Next.js routes live in `app/`. The film catalogue, character profiles, timeline, and trailer playlist live in `src/data.mjs`. Regional release dates and time zones live in `src/settings.mjs`. Update movie-specific IMDb, India availability and booking links in `src/media.mjs`. Keep title IDs stable so existing watchlists continue to work. Each domain keeps its own browser storage.

The artwork and social card live in `assets/`. The arcade includes two MIT-licensed games with local attribution and license texts. See `lib/games/` for the engines and `components/Arcade.jsx` for the controls. Publishing the Next.js source on Vercel uses the included configuration. The generated static site can also be served by a web server that supports directory indexes.

See `docs/sources.md` and `docs/reference-audit.md` for the catalogue and original reference study. Historical documents in `docs/` describe the original Incursion Atlas release.
