'use strict';

/**
 * MARVEL ARCHIVE · TMDB web collector (fallback)
 *
 * Some networks block api.themoviedb.org entirely. This collector reads the
 * official TMDB website through Google's translate proxy, which keeps the data
 * authentic while never sending TMDB credentials to a third party.
 *
 * It produces the exact same JSON files as scripts/collect.js.
 */

const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const crypto = require('crypto');
const { execFile } = require('child_process');
const { promisify } = require('util');
const cheerio = require('cheerio');
const catalog = require('./catalog');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const CACHE_DIR = path.join(ROOT, '.cache', 'tmdb-web');
const CHECKPOINT = path.join(CACHE_DIR, 'records.checkpoint.json');

function readEnvValue(key) {
  for (const file of ['.env.local', '.env']) {
    try {
      const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
      const match = text.match(new RegExp('^\\s*' + key + '\\s*=\\s*(.+)$', 'm'));
      if (match) return match[1].trim().replace(/^["']|["']$/g, '');
    } catch {
      /* file not present */
    }
  }
  return '';
}
const OMDB_KEY = process.env.OMDB_API_KEY || readEnvValue('OMDB_API_KEY') || '';

const POSTER_DIR = path.join(ROOT, 'assets', 'images', 'posters');
const BACKDROP_DIR = path.join(ROOT, 'assets', 'images', 'backdrops');

const PROXY = 'https://www-themoviedb-org.translate.goog';
const TR = { _x_tr_sl: 'auto', _x_tr_tl: 'en', _x_tr_hl: 'en' };
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const CURL = process.platform === 'win32' ? 'curl.exe' : 'curl';
const execFileAsync = promisify(execFile);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const normalize = (value = '') =>
  String(value)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

function proxyUrl(pagePath, params = {}) {
  const url = new URL(PROXY + pagePath);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  for (const [key, value] of Object.entries(TR)) url.searchParams.set(key, value);
  return url.toString();
}

const stats = { requests: 0, cached: 0, retries: 0 };

async function getHtml(url, { minLength = 15000 } = {}) {
  const key = crypto.createHash('sha1').update(url).digest('hex');
  const cacheFile = path.join(CACHE_DIR, `${key}.html`);
  try {
    const stat = await fsp.stat(cacheFile);
    if (stat.size >= minLength) {
      stats.cached += 1;
      return fsp.readFile(cacheFile, 'utf8');
    }
  } catch {
    /* no cache */
  }

  let lastError;
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      stats.requests += 1;
      const tmp = `${cacheFile}.download`;
      const { stdout } = await execFileAsync(CURL, [
        '-sL', '--max-time', '60',
        '-o', tmp,
        '-w', '%{http_code}',
        url,
      ]);
      const status = Number(String(stdout).trim());
      if (status === 429 || status === 503) {
        stats.retries += 1;
        const wait = 6 * attempt + Math.random() * 3;
        console.log(`  · throttled (${status}), waiting ${wait.toFixed(1)}s`);
        await sleep(wait * 1000);
        continue;
      }
      const html = await fsp.readFile(tmp, 'utf8');
      await fsp.unlink(tmp).catch(() => {});
      if (status !== 200) throw new Error(`HTTP ${status}`);
      if (html.length < minLength) throw new Error(`short page (${html.length} B)`);
      if (/unusual traffic|not a robot|captcha/i.test(html.slice(0, 3000))) throw new Error('proxy challenge page');
      await fsp.writeFile(cacheFile, html);
      await sleep(350 + Math.random() * 450);
      return html;
    } catch (error) {
      lastError = error;
      stats.retries += 1;
      await sleep(1500 * attempt + Math.random() * 800);
    }
  }
  throw new Error(`Page fetch failed: ${url} — ${lastError?.message || 'unknown'}`);
}

function parseJsonLd($) {
  let result = null;
  $('script[type="application/ld+json"]').each((i, el) => {
    try {
      const data = JSON.parse($(el).html());
      if (data && ['Movie', 'TVSeries'].includes(data['@type'])) result = data;
    } catch {
      /* ignore malformed blocks */
    }
  });
  return result;
}

function parseDuration(value) {
  if (!value) return null;
  const match = String(value).match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
  if (!match) return null;
  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const total = hours * 60 + minutes;
  return total || null;
}

function imagePath(url) {
  if (!url) return null;
  const match = String(url).match(/\/t\/p\/[^/]+\/(.+)$/);
  return match ? match[1] : null;
}

function median(values) {
  if (!values.length) return null;
  const sorted = values.slice().sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function parseSearch(html, type) {
  const $ = cheerio.load(html);
  const found = new Map();
  $('a[data-media-type]').each((i, el) => {
    const mediaType = $(el).attr('data-media-type');
    if (mediaType !== type) return;
    const href = $(el).attr('href') || '';
    const match = href.match(/\/(movie|tv)\/(\d+)-/);
    if (!match) return;
    const id = Number(match[2]);
    const card = $(el)
      .parents()
      .filter((j, parent) => (($(parent).attr('class') || '').includes('media-card')))
      .first();
    const title = card.find('h2').first().text().trim() || $(el).find('img').attr('alt') || $(el).text().trim();
    const dateText = card.find('.release_date').first().text().trim();
    const yearMatch = dateText.match(/\b(19|20)\d{2}\b/);
    const year = yearMatch ? Number(yearMatch[0]) : null;
    if (!found.has(id)) found.set(id, { tmdbId: id, type: mediaType, title, year, href });
  });
  return [...found.values()];
}

function scoreMatch(entry, candidate) {
  const target = normalize(entry.title);
  const name = normalize(candidate.title);
  let titleScore = 0;
  if (name === target) titleScore = 100;
  else if (name.includes(target) || target.includes(name)) titleScore = 70;
  else {
    const a = new Set(target.split(' '));
    const b = new Set(name.split(' '));
    const overlap = [...a].filter((word) => b.has(word)).length;
    titleScore = (overlap / Math.max(a.size, b.size)) * 60;
  }
  const yearDiff = candidate.year ? Math.abs(candidate.year - entry.year) : 99;
  return { titleScore, yearDiff, score: titleScore + Math.max(0, 30 - yearDiff * 10) };
}

async function findPage(entry) {
  if (entry.tmdbId) {
    return {
      tmdbId: entry.tmdbId,
      type: entry.type,
      title: entry.title,
      year: entry.year,
      href: proxyUrl(`/${entry.type}/${entry.tmdbId}`),
      warning: null,
    };
  }
  const queries = [entry.title, `${entry.title} ${entry.year}`];
  for (const query of queries) {
    const url = proxyUrl('/search', { query });
    const html = await getHtml(url);
    const candidates = parseSearch(html, entry.type);
    if (!candidates.length) continue;
    const scored = candidates
      .map((candidate) => ({ ...candidate, ...scoreMatch(entry, candidate) }))
      .sort((a, b) => b.score - a.score);
    const inYear = scored.filter((c) => c.yearDiff <= 1);
    const best = inYear[0] || scored[0];
    if (best && best.titleScore >= 30) return { ...best, warning: best.yearDiff > 1 ? `year mismatch ${best.year || '?'} vs ${entry.year}` : null };
  }
  return null;
}

async function omdbRating(imdbId) {
  if (!imdbId || !OMDB_KEY) return { rating: null, votes: null };
  try {
    const url = `https://www.omdbapi.com/?i=${imdbId}&apikey=${OMDB_KEY}`;
    const { stdout } = await execFileAsync(CURL, ['-sL', '--max-time', '20', url]);
    const data = JSON.parse(stdout);
    if (data.Response !== 'True') return { rating: null, votes: null };
    const rating = Number(data.imdbRating);
    const votes = Number(String(data.imdbVotes || '').replace(/[^0-9]/g, ''));
    return {
      rating: Number.isFinite(rating) ? rating : null,
      votes: Number.isFinite(votes) ? votes : null,
    };
  } catch {
    return { rating: null, votes: null };
  }
}

async function loadCheckpoint() {
  try {
    const raw = await fsp.readFile(CHECKPOINT, 'utf8');
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

async function saveCheckpoint(records) {
  const tmp = `${CHECKPOINT}.part`;
  await fsp.writeFile(tmp, JSON.stringify(records));
  await fsp.rename(tmp, CHECKPOINT);
}

let checkpointChain = Promise.resolve();
function queueCheckpoint(records) {
  checkpointChain = checkpointChain.then(() => saveCheckpoint(records)).catch(() => {});
  return checkpointChain;
}

async function downloadImage(remotePath, dest, size, minBytes = 6000) {
  if (!remotePath) return false;
  try {
    const stat = await fsp.stat(dest);
    if (stat.size > minBytes) return true;
  } catch {
    /* not cached */
  }
  const remote = encodeURIComponent(`image.tmdb.org/t/p/${size}/${remotePath}`);
  const url = `https://wsrv.nl/?url=${remote}&output=jpg&q=88`;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const tmp = `${dest}.part`;
      const { stdout } = await execFileAsync(CURL, ['-sL', '--max-time', '60', '-o', tmp, '-w', '%{http_code} %{content_type}', url]);
      const [code, type = ''] = String(stdout).trim().split(' ');
      if (code !== '200' || !type.startsWith('image/')) throw new Error(`image ${code} ${type}`);
      const stat = await fsp.stat(tmp);
      if (stat.size < minBytes) throw new Error(`image too small (${stat.size} B)`);
      await fsp.rename(tmp, dest);
      return true;
    } catch (error) {
      if (attempt === 3) {
        console.warn(`  ! image failed: ${remotePath} — ${error.message}`);
        return false;
      }
      await sleep(700 * attempt);
    }
  }
  return false;
}

function parsePage(html, entry) {
  const $ = cheerio.load(html);
  const ld = parseJsonLd($);
  if (!ld) throw new Error('no structured data on page');
  const ogImages = $('meta[property="og:image"]')
    .map((i, el) => $(el).attr('content'))
    .get()
    .filter(Boolean);
  const titleEn = (entry.displayTitle || $('meta[property="og:title"]').attr('content') || ld.name || entry.title).trim();
  const overviewEn = (ld.description || $('meta[property="og:description"]').attr('content') || $('.overview').text() || '')
    .replace(/\s+/g, ' ')
    .trim();
  const dateSource = ld.datePublished || ld.startDate || $('.facts .release').first().text() || '';
  const dateText = String(dateSource);
  const yearMatch = dateText.match(/\b(19|20)\d{2}\b/);
  const year = yearMatch ? Number(yearMatch[0]) : entry.year;
  const releaseDate = dateText.match(/\d{4}-\d{2}-\d{2}/)?.[0] || '';

  const seasons = new Set();
  $('.season').each((i, el) => {
    const match = $(el).text().match(/Season\s+(\d+)/i);
    if (match) seasons.add(Number(match[1]));
  });
  if (!seasons.size) {
    $('a[href*="/season/"]').each((i, el) => {
      const match = ($(el).attr('href') || '').match(/\/season\/(\d+)/);
      if (match) seasons.add(Number(match[1]));
    });
  }
  if (!seasons.size && ld.numberOfSeasons) seasons.add(Number(ld.numberOfSeasons));
  if (!seasons.size && ld.numberOfEpisodes && ld.numberOfEpisodes <= 13) seasons.add(1);

  const profiles = [];
  $('.people.no_image li.profile').each((i, el) => {
    const parts = $(el).find('p');
    const name = parts.eq(0).text().trim();
    const role = parts.eq(1).text().trim();
    if (name) profiles.push({ name, role });
  });

  let cast = (ld.actor || []).slice(0, 6).map((actor) => ({ name: actor.name, character: '' }));
  const castCards = $('.people.scroller .card');
  if (castCards.length) {
    cast = castCards
      .toArray()
      .slice(0, 6)
      .map((element) => {
        const card = $(element);
        return {
          name: card.find('p').eq(0).text().trim(),
          character: card.find('p.character').text().trim().replace(/\s+\d+\s+Episodes?$/i, '').trim(),
        };
      })
      .filter((person) => person.name);
  }

  const genres = Array.isArray(ld.genre) ? ld.genre : ld.genre ? [ld.genre] : [];
  const asArray = (value) => (Array.isArray(value) ? value : value ? [value] : []);
  const ldDirectors = asArray(ld.director).map((person) => person?.name).filter(Boolean);
  const ldCreators = asArray(ld.creator).map((person) => person?.name).filter(Boolean);
  const directors = profiles.length
    ? profiles.filter((person) => /director|creator/i.test(person.role)).map((person) => person.name)
    : [...new Set([...ldDirectors, ...ldCreators])];
  const imdbId =
    (ld.sameAs || [])
      .map((url) => String(url).match(/imdb\.com\/title\/(tt\d+)/)?.[1])
      .find(Boolean) || null;

  const posterPath = imagePath(ld.image) || imagePath(ogImages[0]);
  const backdropUrl = ogImages.find((url) => /\/w780\/|\/w1280\//.test(url)) || ogImages[1] || ogImages[0];
  const backdropPath = imagePath(backdropUrl);

  return {
    titleEn,
    overviewEn,
    releaseDate,
    year,
    runtime: entry.type === 'movie' ? parseDuration(ld.duration) : null,
    seasons: entry.type === 'tv' ? Math.max(...seasons, 0) || null : null,
    episodes: entry.type === 'tv' ? ld.numberOfEpisodes || null : null,
    genres,
    tagline: $('.tagline').first().text().replace(/\s+/g, ' ').trim(),
    directors,
    cast,
    role: profiles,
    imdbId,
    posterPath,
    backdropPath,
    rating: ld.aggregateRating?.ratingValue ?? null,
    votes: ld.aggregateRating?.ratingCount ?? 0,
  };
}

function parsePersian(html) {
  const $ = cheerio.load(html);
  const ld = parseJsonLd($);
  return {
    title: ($('meta[property="og:title"]').attr('content') || ld?.name || '').trim(),
    overview: ($('meta[property="og:description"]').attr('content') || ld?.description || '').replace(/\s+/g, ' ').trim(),
  };
}

async function episodeRuntimeFor(pagePath) {
  try {
    const html = await getHtml(proxyUrl(`${pagePath}/season/1`));
    const $ = cheerio.load(html);
    const values = [];
    $('.episode').each((i, el) => {
      const text = $(el).text().replace(/\s+/g, ' ');
      const match = text.match(/•\s*(\d+)\s*m/);
      if (match) values.push(Number(match[1]));
    });
    return median(values);
  } catch {
    return null;
  }
}

async function processEntry(entry, state) {
  const found = await findPage(entry);
  if (!found) throw new Error('no TMDB search match');
  if (!state.force) {
    const seenKey = state.seen.get(found.tmdbId);
    if (seenKey && seenKey !== entry.key) throw new Error(`duplicate TMDB id ${found.tmdbId}`);
  }
  state.seen.set(found.tmdbId, entry.key);

  const pagePath = new URL(found.href).pathname;
  const enHtml = await getHtml(proxyUrl(pagePath));
  const parsed = parsePage(enHtml, entry);

  let fa = { title: parsed.titleEn, overview: parsed.overviewEn };
  try {
    const faHtml = await getHtml(proxyUrl(pagePath, { language: 'fa-IR' }));
    fa = parsePersian(faHtml);
  } catch (error) {
    state.warnings.push({ key: entry.key, reason: `Persian page failed: ${error.message}` });
  }

  if (!fa.title) fa.title = parsed.titleEn;
  if (!fa.overview) fa.overview = parsed.overviewEn;
  if (fa.title === parsed.titleEn) state.missing.persianTitle.push(entry.key);
  if (fa.overview === parsed.overviewEn) state.missing.persianOverview.push(entry.key);

  const posterLocal = `assets/images/posters/${entry.key}.jpg`;
  const backdropLocal = `assets/images/backdrops/${entry.key}.jpg`;
  const [posterOk, backdropOk] = await Promise.all([
    downloadImage(parsed.posterPath, path.join(ROOT, posterLocal), 'w500', 6000),
    downloadImage(parsed.backdropPath, path.join(ROOT, backdropLocal), 'w1280', 10000),
  ]);
  if (!posterOk) state.missing.poster.push(entry.key);
  if (!backdropOk) state.missing.backdrop.push(entry.key);

  const episodeRuntime = entry.type === 'tv' ? await episodeRuntimeFor(pagePath) : null;
  const imdb = await omdbRating(parsed.imdbId);
  if (parsed.imdbId && !imdb.rating) state.missing.imdb.push(entry.key);

  const record = {
    key: entry.key,
    tmdbId: found.tmdbId,
    type: entry.type,
    format: entry.format || (entry.type === 'tv' ? 'series' : 'movie'),
    animation: Boolean(entry.animation),
    category: entry.category,
    universe: entry.universe,
    franchise: entry.franchise || entry.category,
    mcu: Boolean(entry.mcu || entry.category === 'MCU'),
    phase: entry.phase ?? null,
    saga: entry.saga ?? null,
    featured: Boolean(entry.featured),
    title: { en: parsed.titleEn, fa: fa.title, original: parsed.titleEn },
    overview: { en: parsed.overviewEn, fa: fa.overview },
    releaseDate: parsed.releaseDate,
    year: parsed.year,
    tagline: parsed.tagline,
    poster: posterOk ? posterLocal : null,
    backdrop: backdropOk ? backdropLocal : null,
    ratings: {
      tmdb: parsed.rating ? Number(Number(parsed.rating).toFixed(1)) : null,
      imdb: imdb.rating ?? null,
      imdbVotes: imdb.votes ?? null,
      votes: parsed.votes || 0,
    },
    runtime: parsed.runtime,
    episodeRuntime,
    seasons: parsed.seasons,
    episodes: parsed.episodes,
    genres: parsed.genres,
    directors: parsed.directors,
    cast: parsed.cast,
    imdbId: parsed.imdbId,
    tmdbUrl: `https://www.themoviedb.org${pagePath}`,
    chronoOrder: entry.chronoOrder ?? null,
    chronoGroup: entry.chronoGroup || null,
    releaseOrder: null,
  };
  const existingIndex = state.records.findIndex((item) => item.key === entry.key || item.tmdbId === found.tmdbId);
  if (existingIndex >= 0) {
    const previous = state.records[existingIndex];
    if (previous.tmdbId !== found.tmdbId) state.seen.delete(previous.tmdbId);
    state.records[existingIndex] = record;
  } else {
    state.records.push(record);
  }

  if (found.warning) state.warnings.push({ key: entry.key, reason: found.warning });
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
    fsp.mkdir(CACHE_DIR, { recursive: true }),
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
  const partialRun = Boolean(process.env.KEYS || process.env.LIMIT);
  state.force = partialRun;
  const existing = process.env.FRESH ? [] : await loadCheckpoint();
  if (existing.length) {
    state.records.push(...existing);
    for (const record of existing) state.seen.set(record.tmdbId, record.key);
    console.log(`  Resuming with ${existing.length} checkpointed titles`);
  }
  const doneKeys = new Set(state.records.map((record) => record.key));
  const onlyKeys = (process.env.KEYS || '').split(',').map((k) => k.trim()).filter(Boolean);
  const limit = Number(process.env.LIMIT) || 0;
  let queue = onlyKeys.length
    ? catalog.filter((e) => onlyKeys.includes(e.key))
    : catalog.filter((e) => !doneKeys.has(e.key));
  if (limit) queue = queue.slice(0, limit);
  const total = partialRun ? queue.length : state.records.length + queue.length;
  let done = partialRun ? 0 : state.records.length;

  console.log(`MARVEL ARCHIVE · web collection for ${total} titles\n`);
  const worker = async () => {
    while (queue.length) {
      const entry = queue.shift();
      try {
        await processEntry(entry, state);
      } catch (error) {
        state.failures.push({ key: entry.key, title: entry.title, year: entry.year, reason: error.message });
      }
      done += 1;
      await queueCheckpoint(state.records);
      if (done % 5 === 0 || done === total) {
        console.log(`  [${String(done).padStart(3)}/${total}] collected ${state.records.length}, failed ${state.failures.length}`);
      }
    }
  };
  await Promise.all(Array.from({ length: partialRun ? 1 : 2 }, worker));

  const sorted = state.records.slice().sort((a, b) => {
    const da = a.releaseDate || '9999';
    const db = b.releaseDate || '9999';
    return da.localeCompare(db) || a.title.en.localeCompare(b.title.en);
  });
  sorted.forEach((record, index) => {
    record.releaseOrder = index + 1;
  });

  const missing = {
    poster: sorted.filter((r) => !r.poster).map((r) => r.key),
    backdrop: sorted.filter((r) => !r.backdrop).map((r) => r.key),
    persianTitle: sorted.filter((r) => !r.title.fa || r.title.fa === r.title.en).map((r) => r.key),
    persianOverview: sorted.filter((r) => !r.overview.fa || r.overview.fa === r.overview.en).map((r) => r.key),
    imdb: sorted.filter((r) => r.ratings?.imdb == null).map((r) => r.key),
  };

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
    collectionMode: 'TMDB website (network fallback)',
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
      poster: missing.poster.length,
      backdrop: missing.backdrop.length,
      persianTitle: missing.persianTitle.length,
      persianOverview: missing.persianOverview.length,
      imdb: missing.imdb.length,
    },
    requests: stats.requests,
    cacheHits: stats.cached,
    imdbRatingsAvailable: missing.imdb.length < sorted.length,
  };
  await fsp.writeFile(path.join(DATA_DIR, 'meta.json'), JSON.stringify(meta, null, 2) + '\n');

  const durationSeconds = Math.round((Date.now() - started) / 1000);
  const report = {
    status: state.failures.length ? 'partial' : 'complete',
    mode: 'web',
    generatedAt: new Date().toISOString(),
    catalogSize: catalog.length,
    collected: sorted.length,
    failed: state.failures.length,
    durationSeconds,
    requests: stats.requests,
    cacheHits: stats.cached,
    retries: stats.retries,
    failures: state.failures,
    warnings: state.warnings,
    missing: {
      poster: missing.poster,
      backdrop: missing.backdrop,
      persianTitle: missing.persianTitle,
      persianOverview: missing.persianOverview,
      imdb: missing.imdb,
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
  console.log(`  Requests      : ${stats.requests} (cache ${stats.cached}, retries ${stats.retries})`);
  console.log(`  Duration      : ${durationSeconds}s`);
  console.log(`  Missing poster: ${missing.poster.length}  backdrop: ${missing.backdrop.length}`);
  console.log(`  Missing FA ov.: ${missing.persianOverview.length}  IMDb: ${missing.imdb.length}`);
  if (state.failures.length) {
    console.log('\n  Needs attention:');
    for (const failure of state.failures) console.log(`   - ${failure.key}: ${failure.reason}`);
  }
  console.log('──────────────────────────────────────────────\n');
}

main().catch((error) => {
  console.error('\nFATAL:', error);
  process.exit(1);
});
