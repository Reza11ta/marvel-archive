# MARVEL ARCHIVE

A premium, trilingual (English / Persian / German) cinematic library of Marvel films, television series and animation — built as a static website with **HTML5, vanilla CSS and vanilla JavaScript**.

The design takes its atmosphere from oxidised emerald, brushed metal and near-black cinematic light. It is an independent, personal portfolio project and is **not** affiliated with Marvel Studios, The Walt Disney Company or TMDB.

![MARVEL ARCHIVE](assets/favicon.svg)

## Highlights

- Curated archive of 133 Marvel productions from 1998 to 2025.
- MCU phases assigned only to MCU live-action productions; animations keep their own category.
- Separate universes: MCU, Marvel Television, Fox X-Men, Sony's Spider-Man Universe, Spider-Verse, Raimi trilogy, Amazing Spider-Man, Fantastic Four, Blade, Marvel Knights and more.
- Search across English, Persian and German titles, cast, directors, genres and universes.
- Filters for type, universe, MCU phase, year and genre; five sort modes including release order and in-universe chronology.
- Cinematic detail modal with backdrop, poster, overview, cast, crew, runtime, seasons/episodes and timeline.
- Complete RTL Persian interface with locally hosted Vazirmatn, plus local Sora and Manrope.
- German and English use a polished LTR layout; a fixed language dock keeps EN / FA / DE reachable while scrolling.
- Local JSON data and locally downloaded artwork. **No API calls are made when the site is used.**
- Responsive layouts, lazy images, reduced-motion support, keyboard-friendly controls.
- Fixed language dock, back-to-top button and refined MCU phase numerals with English digits in every language.
- Compact archive-first interface with no navigation bar or hero; animations remain in the main library rather than a separate section.
- Featured cards use local landscape backdrops with titles below the artwork; readable badges distinguish movies, TV series and animation.
- All 133 productions have English, Persian and German titles and overviews, written for natural, conversational reading.

## Technology

- HTML5
- Vanilla CSS (custom properties, grid, flexbox, container-free responsive layout)
- Vanilla JavaScript ES modules
- Node.js only for development tooling (TMDB collection, local server, validation)
- No frontend framework, no build step, no runtime dependency

## Project structure

```
.
├── index.html
├── css/
│   ├── base.css          # tokens, fonts, reset, atmosphere
│   ├── layout.css        # header, intro, sections, footer
│   ├── components.css    # cards, filters, phases, modal
│   └── responsive.css    # intentional mobile / tablet layouts
├── js/
│   ├── app.js            # state, filters, events, orchestration
│   ├── data.js           # local JSON loading and normalization
│   ├── i18n.js           # EN/FA dictionary and formatters
│   ├── modal.js          # accessible detail dialog
│   └── render.js         # cards and archive sections
├── data/
│   ├── movies.json
│   ├── tv-shows.json
│   ├── animations.json
│   ├── collections.json
│   ├── meta.json
│   └── collection-report.json
├── assets/
│   ├── fonts/
│   └── images/
│       ├── posters/
│       └── backdrops/
├── scripts/
│   ├── catalog.js        # curated list of titles
│   ├── collect.js        # TMDB API collector
│   ├── collect-web.js    # TMDB website fallback collector
│   ├── validate-data.js
│   └── serve.js
├── .github/workflows/collect.yml
└── .env.example
```

## Run locally

```bash
npm run serve
```

Open <http://localhost:4173>. The site must be served over HTTP because it uses ES modules and `fetch()` for local JSON.

You can use any static server instead:

```bash
python -m http.server 4173
```

Opening `index.html` directly with `file://` will show the built-in error state.

## TMDB data collection

Create a local `.env.local` file in the project root:

```env
TMDB_BEARER_TOKEN=your_v4_read_access_token
# or, as a fallback:
TMDB_API_KEY=your_v3_api_key
# optional, for IMDb ratings
OMDB_API_KEY=your_omdb_key
```

The legacy variable name `API_Read_Access_Token` in a root `.env` file is also supported. `OMDB_API_KEY` is optional: when present, the web collector enriches records with IMDb ratings from OMDb; without it, IMDb ratings stay `null` while TMDB ratings remain complete.

Then:

```bash
npm run collect       # official TMDB API
npm run collect:web   # fallback: official TMDB website, no credentials exposed
npm run validate      # check JSON integrity and local images
```

The collector:

- searches TMDB by title and year, avoiding remakes and duplicate TMDB IDs;
- fetches English and Persian metadata, cast, crew, ratings, seasons and episode counts;
- downloads posters (`w500`) and backdrops (`w1280`) into `assets/images/`;
- retries failed requests, handles rate limits, caches website pages, and never hardcodes credentials;
- writes `data/*.json` plus `data/collection-report.json` with failures, warnings and missing assets.

`scripts/collect.js` is the primary API path. `scripts/collect-web.js` is a resilient fallback for networks where `api.themoviedb.org` is unreachable: it reads the same official TMDB pages through Google’s translate proxy, never sends TMDB credentials to a third party, caches pages, supports resumable checkpoints, and writes an identical schema. Use `FRESH=1 npm run collect:web` to ignore the checkpoint and rebuild from scratch.

### GitHub Actions

`.github/workflows/collect.yml` can refresh the dataset automatically. Add `TMDB_BEARER_TOKEN` as an encrypted repository secret, then run the **Collect TMDB data** workflow manually. The workflow commits refreshed data back to the repository.

## Deploy to GitHub Pages

1. Push the project to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`.
5. Save. The site will be published at `https://<user>.github.io/<repo>/`.

The project is fully static and uses relative paths, so no base-path configuration is needed. `.nojekyll` is included so files are served as-is.

## Data model (abridged)

Each record contains:

`key`, `tmdbId`, `type`, `format`, `animation`, `category`, `universe`, `franchise`, `mcu`, `phase`, `saga`, `featured`, `title { en, fa, de, original }`, `overview { en, fa, de }`, `releaseDate`, `year`, `tagline`, `poster`, `backdrop`, `ratings { tmdb, imdb, votes }`, `runtime`, `episodeRuntime`, `seasons`, `episodes`, `genres`, `directors`, `cast`, `imdbId`, `tmdbUrl`, `chronoOrder`, `chronoGroup`, `releaseOrder`.

All current records contain all three languages. Title and overview helpers also handle blank or whitespace-only values, using another available language or a localized message. Missing images render a designed poster placeholder rather than an empty card.

## Chronology notes

Release order is based on real release dates. Chronological order is a curated, coarse in-universe placement. The MCU is grouped by narrative era (`1943–1945`, `2018–2023`, `2026–2027`, etc.) instead of pretending every title has an exact date. Fox’s X-Men, Sony’s universe, the Raimi trilogy, the Amazing Spider-Man films and the Spider-Verse are kept as separate timelines. Animated productions do not receive MCU phases.

## Attribution and limitations

- Interface attribution to TMDB was removed at the project owner's request; metadata and artwork are still sourced from TMDB.

- Metadata and artwork originate from [The Movie Database (TMDB)](https://www.themoviedb.org/).
- Marvel characters, titles and artwork belong to their respective rights holders. This is a non-commercial personal portfolio project.
- IMDb ratings are included when an `OMDB_API_KEY` is configured; otherwise the field is `null` and `data/collection-report.json` records the limitation. TMDB ratings are always included.
- Local translations fill TMDB's gaps: 20 Persian titles and 41 overviews were completed from the existing production context without changing factual metadata.
- The archive is curated, not exhaustive.

## Refinement verification

`npm run validate` checks all records for complete trilingual titles and overviews, duplicate IDs/keys and local artwork availability.

Focused browser checks passed for EN/FA/DE search, combined filters, all five sorting modes, reset and empty states, phase/universe shortcuts, modal opening/closing and focus restoration, language persistence, deep links, loading retry and reduced motion. All 31 animations remain accessible. The five requested featured backdrops were checked on desktop and touch mobile. All three languages were checked at widths of 320, 375, 390, 640, 768, 1024 and 1440 pixels with no horizontal overflow. The fixed language dock, back-to-top button, footer creator links and MCU phase numerals were also verified.

## Credits

Made with ☕ by [Reza Tavakoli](https://reza11ta.github.io/portfolio/).
