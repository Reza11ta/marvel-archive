'use strict';

/**
 * MARVEL ARCHIVE · TMDB data collector
 *
 * Reads credentials from .env.local / .env or from environment variables.
 * Writes data/*.json and downloads artwork into assets/images/.
 * Runs locally or inside GitHub Actions (where TMDB is reachable).
 */

const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const catalog = require('./catalog');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const POSTER_DIR = path.join(ROOT, 'assets', 'images', 'posters');
const BACKDROP_DIR = path.join(ROOT, 'assets', 'images', 'backdrops');
const API_BASE = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

function parseEnvFile(file) {
  try {
    const text = fs.readFileSync(file, 'utf8');
    const out = {};
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z0-9_.]+)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      out[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
    }
    return out;
  } catch {
    return {};
  }
}

const fileEnv = {
  ...parseEnvFile(path.join(ROOT, '.env')),
  ...parseEnvFile(path.join(ROOT, '.env.local')),
};
const BEARER = process.env.TMDB_BEARER_TOKEN || fileEnv.TMDB_BEARER_TOKEN || fileEnv.API_Read_Access_Token || '';
const API_KEY = process.env.TMDB_API_KEY || fileEnv.TMDB_API_KEY || '';

if (!BEARER && !API_KEY) {
  console.error('Missing TMDB credentials. Add TMDB_BEARER_TOKEN to .env.local or the environment.');
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const normalize = (value = '') =>
  String(value)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const stats = {
  requests: 0,
  retries: 0,
};

async function tmdb(endpoint, params = {}) {
  const url = new URL(API_BASE + endpoint);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value));
  }
  if (!BEARER && API_KEY) url.searchParams.set('api_key', API_KEY);

  let lastError;
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    try {
      stats.requests += 1;
      const res = await fetch(url, {
        headers: {
          accept: 'application/json',
          ...(BEARER ? { authorization: `Bearer ${BEARER}` } : {}),
        },
        signal: AbortSignal.timeout(30000),
      });
      if (res.status === 429) {
        const wait = Number(res.headers.get('retry-after') || 2);
        stats.retries += 1;
        console.log(`  · rate limited, waiting ${wait}s`);
        await sleep(wait * 1000);
        continue;
      }
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`TMDB ${res.status} ${res.statusText}`);
      return await res.json();
    } catch (error) {
      lastError = error;
      stats.retries += 1;
      await sleep(400 * attempt + Math.random() * 300);
    }
  }
  throw new Error(`TMDB request failed after retries: ${endpoint} — ${lastError?.message || 'unknown'}`);
}

async function findMatch(entry) {
  if (entry.tmdbId) {
    return {
      result: {
        id: entry.tmdbId,
        title: entry.title,
        release_date: `${entry.year}-01-01`,
        first_air_date: `${entry.year}-01-01`,
      },
      warning: [],
    };
  }
  const isTv = entry.type === 'tv';
  const data = await tmdb(isTv ? '/search/tv' : '/search/movie', {
    query: entry.title,
    ...(isTv ? { first_air_date_year: entry.year } : { year: entry.year }),
    language: 'en-US',
    include_adult: 'false',
    page: 1,
  });
  const results = data?.results || [];
  if (!results.length) return { result: null, reason: 'no search results' };

  const scored = results.map((item) => {
    const date = isTv ? item.first_air_date : item.release_date;
    const itemYear = Number((date || '').slice(0, 4)) || 0;
    const yearDiff = itemYear ? Math.abs(itemYear - entry.year) : 99;
    const names = [item.title || item.name, item.original_title || item.original_name].filter(Boolean);
    const target = normalize(entry.title);
    let titleScore = 0;
    for (const name of names) {
      const n = normalize(name);
      if (n === target) titleScore = Math.max(titleScore, 100);
      else if (n.includes(target) || target.includes(n)) titleScore = Math.max(titleScore, 70);
      else {
        const a = new Set(target.split(' '));
        const b = new Set(n.split(' '));
        const overlap = [...a].filter((w) => b.has(w)).length;
        titleScore = Math.max(titleScore, (overlap / Math.max(a.size, b.size)) * 60);
      }
    }
    return {
      item,
      yearDiff,
      titleScore,
      score: titleScore + Math.max(0, 30 - yearDiff * 10) + Math.min(10, (item.popularity || 0) / 20),
    };
  });

  scored.sort((a, b) => b.score - a.score);
  const inYear = scored.filter((s) => s.yearDiff <= 1);
  const best = inYear[0] || scored[0];
  const warning = [];
  if (best.yearDiff > 1) warning.push(`year mismatch: wanted ${entry.year}, got ${(best.item.release_date || best.item.first_air_date || '').slice(0, 4) || '?'}`);
  if (best.titleScore < 40) warning.push('low title similarity');
  return { result: best.item, yearDiff: best.yearDiff, titleScore: best.titleScore, warning };
}

async function imdbRating(imdbId) {
  if (!imdbId) return { rating: null, checked: false };
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const res = await fetch(`https://www.imdb.com/title/${imdbId}/`, {
        headers: {
          'user-agent': UA,
          'accept-language': 'en-US,en;q=0.9',
          accept: 'text/html,application/xhtml+xml',
        },
        signal: AbortSignal.timeout(20000),
      });
      if (res.status === 403 || res.status === 404) return { rating: null, checked: true };
      if (!res.ok) throw new Error(`IMDb ${res.status}`);
      const html = await res.text();
      const match =
        html.match(/"aggregateRating"\s*:\s*\{[^}]*?"ratingValue"\s*:\s*"?([\d.]+)/) ||
        html.match(/"ratingValue"\s*:\s*([\d.]+)/);
      return { rating: match ? Number(match[1]) : null, checked: true };
    } catch {
      await sleep(700 * attempt);
    }
  }
  return { rating: null, checked: false };
}

async function downloadImage(remotePath, dest, size, minBytes = 6000) {
  if (!remotePath) return false;
  try {
    const st = await fsp.stat(dest);
    if (st.size > minBytes) return true;
  } catch {
    /* not cached */
  }
  const url = `${IMAGE_BASE}/${size}${remotePath}`;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(45000) });
      const type = res.headers.get('content-type') || '';
      if (!res.ok || !type.startsWith('image/')) throw new Error(`image ${res.status} ${type}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < minBytes) throw new Error(`image too small (${buf.length} B)`);
      const tmp = `${dest}.part`;
      await fsp.writeFile(tmp, buf);
      await fsp.rename(tmp, dest);
      return true;
    } catch (error) {
      if (attempt === 3) {
        console.warn(`  ! image failed: ${url} — ${error.message}`);
        return false;
      }
      await sleep(600 * attempt);
    }
  }
  return false;
}

function pickName(translation, fallback) {
  const value = translation?.title || translation?.name || translation?.data?.title || translation?.data?.name;
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}
function pickOverview(translation, fallback) {
  const value = translation?.overview || translation?.data?.overview;
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

async function processEntry(entry, state) {
  const isTv = entry.type === 'tv';
  const match = await findMatch(entry);
  if (!match.result) {
    state.failures.push({ key: entry.key, title: entry.title, year: entry.year, reason: match.reason || 'no match' });
    return;
  }
  const tmdbId = match.result.id;
  if (state.seen.has(tmdbId)) {
    state.warnings.push({ key: entry.key, title: entry.title, reason: `duplicate TMDB id ${tmdbId} (already used)` });
    return;
  }
  state.seen.set(tmdbId, entry.key);

  const details = await tmdb(`/${isTv ? 'tv' : 'movie'}/${tmdbId}`, {
    append_to_response: isTv ? 'aggregate_credits,credits,external_ids,translations' : 'credits,external_ids,translations',
    language: 'en-US',
  });
  if (!details) throw new Error(`details unavailable for ${tmdbId}`);

  const translations = details.translations?.translations || [];
  const fa = translations.find((t) => t.iso_639_1 === 'fa' && (t.data?.title || t.data?.name)) ||
    translations.find((t) => t.iso_639_1 === 'fa');

  const titleEn = entry.displayTitle || (isTv ? details.name : details.title) || entry.title;
  const originalTitle = (isTv ? details.original_name : details.original_title) || titleEn;
  const overviewEn = (details.overview || '').trim();
  const titleFa = pickName(fa, titleEn);
  const overviewFa = pickOverview(fa, overviewEn);

  if (!overviewFa || overviewFa === overviewEn) state.missing.persianOverview.push(entry.key);
  if (!titleFa || titleFa === titleEn) state.missing.persianTitle.push(entry.key);

  const releaseDate = ((isTv ? details.first_air_date : details.release_date) || '').trim();
  const year = Number(releaseDate.slice(0, 4)) || entry.year;

  let cast = [];
  if (isTv) {
    const list = (details.aggregate_credits?.cast || details.credits?.cast || [])
      .slice()
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    cast = list.slice(0, 6).map((c) => ({
      name: c.name,
      character: c.roles?.[0]?.character || c.character || '',
    }));
  } else {
    cast = (details.credits?.cast || [])
      .slice()
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .slice(0, 6)
      .map((c) => ({ name: c.name, character: c.character || '' }));
  }

  const directors = isTv
    ? (details.created_by || []).map((p) => p.name)
    : (details.credits?.crew || []).filter((c) => c.job === 'Director').map((c) => c.name);

  const genres = (details.genres || []).map((g) => g.name);
  const episodeRuntime = isTv
    ? (details.episode_run_time?.[0] || details.last_episode_to_air?.runtime || null)
    : null;

  const posterLocal = `assets/images/posters/${entry.key}.jpg`;
  const backdropLocal = `assets/images/backdrops/${entry.key}.jpg`;
  const [posterOk, backdropOk] = await Promise.all([
    downloadImage(details.poster_path, path.join(ROOT, posterLocal), 'w500', 6000),
    downloadImage(details.backdrop_path, path.join(ROOT, backdropLocal), 'w1280', 10000),
  ]);
  if (!posterOk) state.missing.poster.push(entry.key);
  if (!backdropOk) state.missing.backdrop.push(entry.key);

  const imdbId = details.external_ids?.imdb_id || null;
  const imdb = await imdbRating(imdbId);
  if (imdb.checked && !imdb.rating) state.missing.imdb.push(entry.key);

  const record = {
    key: entry.key,
    tmdbId,
    type: entry.type,
    format: entry.format || (isTv ? 'series' : 'movie'),
    animation: Boolean(entry.animation),
    category: entry.category,
    universe: entry.universe,
    franchise: entry.franchise || entry.category,
    mcu: Boolean(entry.mcu || entry.category === 'MCU'),
    phase: entry.phase ?? null,
    saga: entry.saga ?? null,
    featured: Boolean(entry.featured),
    title: { en: titleEn, fa: titleFa, original: originalTitle },
    overview: { en: overviewEn, fa: overviewFa },
    releaseDate,
    year,
    tagline: (details.tagline || '').trim(),
    poster: posterOk ? posterLocal : null,
    backdrop: backdropOk ? backdropLocal : null,
    ratings: {
      tmdb: details.vote_average ? Number(details.vote_average.toFixed(1)) : null,
      imdb: imdb.rating,
      votes: details.vote_count || 0,
    },
    runtime: isTv ? null : details.runtime || null,
    episodeRuntime,
    seasons: isTv ? details.number_of_seasons || null : null,
    episodes: isTv ? details.number_of_episodes || null : null,
    genres,
    directors,
    cast,
    imdbId,
    tmdbUrl: `https://www.themoviedb.org/${isTv ? 'tv' : 'movie'}/${tmdbId}`,
    chronoOrder: entry.chronoOrder ?? null,
    chronoGroup: entry.chronoGroup || null,
    releaseOrder: null,
  };

  if (match.warning?.length) {
    state.warnings.push({ key: entry.key, title: entry.title, reason: match.warning.join('; ') });
  }
  state.records.push(record);
}

function groupBy(records, field) {
  const map = new Map();
  for (const record of records) {
    const value = record[field];
    if (!value) continue;
    if (!map.has(value)) map.set(value, []);
    map.get(value).push(record.key);
  }
  return [...map.entries()]
    .map(([id, keys]) => ({ id, count: keys.length, keys }))
    .sort((a, b) => b.count - a.count || String(a.id).localeCompare(String(b.id)));
}

async function main() {
  await Promise.all([
    fsp.mkdir(DATA_DIR, { recursive: true }),
    fsp.mkdir(POSTER_DIR, { recursive: true }),
    fsp.mkdir(BACKDROP_DIR, { recursive: true }),
  ]);

  const started = Date.now();
  const state = {
    records: [],
    failures: [],
    warnings: [],
    missing: { poster: [], backdrop: [], persianTitle: [], persianOverview: [], imdb: [] },
    seen: new Map(),
  };

  const queue = catalog.slice();
  const total = queue.length;
  let done = 0;
  console.log(`MARVEL ARCHIVE · collecting ${total} titles from TMDB\n`);

  const worker = async () => {
    while (queue.length) {
      const entry = queue.shift();
      try {
        await processEntry(entry, state);
      } catch (error) {
        state.failures.push({ key: entry.key, title: entry.title, year: entry.year, reason: error.message });
      }
      done += 1;
      if (done % 5 === 0 || done === total) {
        console.log(`  [${String(done).padStart(3)}/${total}] collected ${state.records.length}, failed ${state.failures.length}`);
      }
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));

  // Release order uses real release dates across the whole archive.
  const sorted = state.records.slice().sort((a, b) => {
    const da = a.releaseDate || '9999';
    const db = b.releaseDate || '9999';
    return da.localeCompare(db) || a.title.en.localeCompare(b.title.en);
  });
  sorted.forEach((record, index) => {
    record.releaseOrder = index + 1;
  });

  const movies = sorted.filter((r) => r.type === 'movie' && !r.animation);
  const shows = sorted.filter((r) => r.type === 'tv' && !r.animation);
  const animations = sorted.filter((r) => r.animation);

  await fsp.writeFile(path.join(DATA_DIR, 'movies.json'), JSON.stringify(movies, null, 2) + '\n');
  await fsp.writeFile(path.join(DATA_DIR, 'tv-shows.json'), JSON.stringify(shows, null, 2) + '\n');
  await fsp.writeFile(path.join(DATA_DIR, 'animations.json'), JSON.stringify(animations, null, 2) + '\n');

  const phases = [1, 2, 3, 4, 5, 6].map((phase) => ({
    phase,
    saga: phase <= 3 ? 'The Infinity Saga' : 'The Multiverse Saga',
    count: sorted.filter((r) => r.phase === phase).length,
    keys: sorted.filter((r) => r.phase === phase).map((r) => r.key),
  }));

  const collections = {
    generatedAt: new Date().toISOString(),
    universes: groupBy(sorted, 'universe'),
    categories: groupBy(sorted, 'category'),
    franchises: groupBy(sorted, 'franchise'),
    phases,
    sagas: groupBy(sorted, 'saga'),
  };
  await fsp.writeFile(path.join(DATA_DIR, 'collections.json'), JSON.stringify(collections, null, 2) + '\n');

  const years = sorted.map((r) => r.year).filter(Boolean);
  const meta = {
    generatedAt: new Date().toISOString(),
    source: 'TMDB',
    attribution: 'This product uses the TMDB API but is not endorsed or certified by TMDB.',
    total: sorted.length,
    movies: movies.length,
    shows: shows.length,
    animations: animations.length,
    mcu: sorted.filter((r) => r.mcu).length,
    phases,
    universes: collections.universes,
    years: { min: Math.min(...years), max: Math.max(...years) },
    featured: sorted.filter((r) => r.featured).map((r) => r.key),
    missing: {
      poster: state.missing.poster.length,
      backdrop: state.missing.backdrop.length,
      persianTitle: state.missing.persianTitle.length,
      persianOverview: state.missing.persianOverview.length,
      imdb: state.missing.imdb.length,
    },
    requests: stats.requests,
  };
  await fsp.writeFile(path.join(DATA_DIR, 'meta.json'), JSON.stringify(meta, null, 2) + '\n');

  const durationSeconds = Math.round((Date.now() - started) / 1000);
  const report = {
    status: state.failures.length ? 'partial' : 'complete',
    generatedAt: new Date().toISOString(),
    catalogSize: catalog.length,
    collected: sorted.length,
    failed: state.failures.length,
    durationSeconds,
    requests: stats.requests,
    retries: stats.retries,
    failures: state.failures,
    warnings: state.warnings,
    missing: {
      poster: state.missing.poster,
      backdrop: state.missing.backdrop,
      persianTitle: state.missing.persianTitle,
      persianOverview: state.missing.persianOverview,
      imdb: state.missing.imdb,
    },
  };
  await fsp.writeFile(path.join(DATA_DIR, 'collection-report.json'), JSON.stringify(report, null, 2) + '\n');

  console.log('\n──────────────────────────────────────────────');
  console.log(`  Collected     : ${sorted.length}/${catalog.length}`);
  console.log(`  Movies        : ${movies.length}`);
  console.log(`  TV series     : ${shows.length}`);
  console.log(`  Animation     : ${animations.length}`);
  console.log(`  MCU entries   : ${meta.mcu}`);
  console.log(`  Failed        : ${state.failures.length}`);
  console.log(`  Warnings      : ${state.warnings.length}`);
  console.log(`  Requests      : ${stats.requests} (retries ${stats.retries})`);
  console.log(`  Duration      : ${durationSeconds}s`);
  console.log(`  Missing poster: ${state.missing.poster.length}  backdrop: ${state.missing.backdrop.length}`);
  console.log(`  Missing FA ov.: ${state.missing.persianOverview.length}  IMDb rating: ${state.missing.imdb.length}`);
  if (state.failures.length) {
    console.log('\n  Needs attention:');
    for (const f of state.failures) console.log(`   - ${f.key}: ${f.reason}`);
  }
  console.log('──────────────────────────────────────────────\n');
}

main().catch((error) => {
  console.error('\nFATAL:', error);
  process.exit(1);
});
