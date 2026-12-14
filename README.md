# MARVEL ARCHIVE

A premium, trilingual library of Marvel films, series and animation — built with HTML, vanilla CSS and vanilla JavaScript.

## Highlights

- 133 curated productions from 1998 to 2025: 76 films, 26 series and 31 animations.
- English, Persian and German interfaces with instant switching and saved preference.
- Persian RTL layout; English and German LTR, with local Sora, Manrope and Vazirmatn fonts.
- Search, type/universe/phase/year/genre filters and five sort modes, including story chronology.
- Cinematic detail modal with artwork, cast, crew, runtime, seasons and timeline.
- Fixed language dock, back-to-top button and polished MCU phase cards.
- Local JSON and downloaded artwork. No API calls at runtime.

## Stack

HTML5 · vanilla CSS (grid, flexbox, custom properties) · vanilla JavaScript ES modules · Node.js for tooling only. No framework, build step or runtime dependency.

## Structure

```
index.html
css/          base, layout, components, responsive
js/           app, data, i18n, render, modal
data/         movies, tv-shows, animations, collections, meta
assets/       fonts, posters, backdrops, thumbnails
scripts/      catalog, collectors, validator, local server
.github/      TMDB collection workflow
```

## Run locally

```bash
npm run serve      # http://localhost:4173
npm run validate   # data integrity check
```

The site must be served over HTTP because it loads JSON with `fetch()`.

## Data

Each record stores `title` and `overview` in `en`, `fa` and `de`, plus metadata, artwork paths, ratings, cast, crew and chronology. Posters and backdrops are local. To refresh data, run `npm run collect` (TMDB API) or `npm run collect:web` (website fallback).

## Deploy

Push to GitHub, then use **Settings → Pages → Deploy from a branch → `main` / root**. `.nojekyll` disables Jekyll processing; relative paths need no base configuration.

## Credits

Made with ☕ by [Reza Tavakoli](https://reza11ta.github.io/portfolio/).

Metadata and artwork originate from [TMDB](https://www.themoviedb.org/). This is a non-commercial personal project, not affiliated with Marvel Studios, The Walt Disney Company or TMDB. Characters and artwork belong to their respective rights holders.
