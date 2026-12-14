/* MARVEL ARCHIVE · local data loading and normalization */

const DATA_FILES = ['movies.json', 'tv-shows.json', 'animations.json'];

export function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function initialsFor(title) {
  const words = String(title || '')
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .split(/\s+/)
    .filter(Boolean);
  return ((words[0]?.[0] || 'M') + (words[1]?.[0] || '')).toUpperCase();
}

function normalizeRecord(record) {
  const cast = Array.isArray(record.cast) ? record.cast : [];
  const genres = Array.isArray(record.genres) ? record.genres : [];
  const directors = Array.isArray(record.directors) ? record.directors : [];
  const title = record.title || {};
  const overview = record.overview || {};
  const searchText = normalizeText([
    title.en,
    title.fa,
    title.de,
    title.original,
    record.universe,
    record.category,
    record.franchise,
    record.chronoGroup,
    ...genres,
    ...directors,
    ...cast.map((person) => person.name),
    ...cast.map((person) => person.character),
    record.year,
  ].join(' '));

  return {
    ...record,
    title: { en: title.en || '', fa: title.fa || '', de: title.de || '', original: title.original || title.en || '' },
    overview: { en: overview.en || '', fa: overview.fa || '', de: overview.de || '' },
    cast,
    genres,
    directors,
    animation: Boolean(record.animation),
    type: record.type === 'tv' ? 'tv' : 'movie',
    posterPath: record.poster ? `./${record.poster}` : '',
    backdropPath: record.backdrop ? `./${record.backdrop}` : '',
    rating: record.ratings?.imdb ?? record.ratings?.tmdb ?? null,
    tmdbRating: record.ratings?.tmdb ?? null,
    imdbRating: record.ratings?.imdb ?? null,
    initials: initialsFor(title.en || title.fa),
    searchText,
  };
}

async function fetchJson(file) {
  const response = await fetch(`./data/${file}`, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
  return response.json();
}

export async function loadArchive() {
  const [movies, shows, animations, collections, meta] = await Promise.all([
    fetchJson(DATA_FILES[0]),
    fetchJson(DATA_FILES[1]),
    fetchJson(DATA_FILES[2]),
    fetchJson('collections.json').catch(() => null),
    fetchJson('meta.json').catch(() => null),
  ]);

  const seen = new Set();
  const records = [];
  for (const raw of [...movies, ...shows, ...animations]) {
    if (!raw?.key || seen.has(raw.key)) continue;
    seen.add(raw.key);
    records.push(normalizeRecord(raw));
  }

  if (!records.length) throw new Error('Archive contains no records');

  const years = [...new Set(records.map((record) => record.year).filter(Boolean))].sort((a, b) => b - a);
  const genres = [...new Set(records.flatMap((record) => record.genres))].sort((a, b) => a.localeCompare(b));
  const universities = collections?.universes?.length
    ? collections.universes
    : buildUniverses(records);

  return {
    records,
    meta: meta || {
      total: records.length,
      movies: records.filter((r) => r.type === 'movie' && !r.animation).length,
      shows: records.filter((r) => r.type === 'tv' && !r.animation).length,
      animations: records.filter((r) => r.animation).length,
      mcu: records.filter((r) => r.mcu).length,
      years: { min: Math.min(...years), max: Math.max(...years) },
    },
    collections: collections || { universes: universities, phases: buildPhases(records) },
    years,
    genres,
    byKey: new Map(records.map((record) => [record.key, record])),
  };
}

function buildUniverses(records) {
  const map = new Map();
  for (const record of records) {
    if (!record.universe) continue;
    map.set(record.universe, (map.get(record.universe) || 0) + 1);
  }
  return [...map.entries()].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count);
}

function buildPhases(records) {
  return [1, 2, 3, 4, 5, 6].map((phase) => ({
    phase,
    count: records.filter((record) => record.phase === phase).length,
    keys: records.filter((record) => record.phase === phase).map((record) => record.key),
  }));
}

export function buildStats(records) {
  return {
    total: records.length,
    movies: records.filter((record) => record.type === 'movie' && !record.animation).length,
    shows: records.filter((record) => record.type === 'tv' && !record.animation).length,
    animation: records.filter((record) => record.animation).length,
    mcu: records.filter((record) => record.mcu).length,
  };
}
