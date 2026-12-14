'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const files = ['movies.json', 'tv-shows.json', 'animations.json', 'collections.json', 'meta.json'];
const records = [];

for (const file of files.slice(0, 3)) {
  const full = path.join(ROOT, 'data', file);
  if (!fs.existsSync(full)) {
    console.error(`Missing data file: ${file}`);
    process.exit(1);
  }
  const rows = JSON.parse(fs.readFileSync(full, 'utf8'));
  for (const row of rows) records.push({ ...row, _file: file });
}

const keys = new Set();
const ids = new Set();
let errors = 0;
let missingPosters = 0;
let missingBackdrops = 0;
let missingFa = 0;
let missingEnglish = 0;
let missingPersianTitles = 0;
let missingGerman = 0;

for (const record of records) {
  if (!record.key || !record.tmdbId || !record.title?.en) {
    console.error(`Invalid record: ${record.key || '(no key)'}`);
    errors += 1;
  }
  if (keys.has(record.key)) {
    console.error(`Duplicate key: ${record.key}`);
    errors += 1;
  }
  if (ids.has(record.tmdbId)) {
    console.error(`Duplicate TMDB id: ${record.tmdbId}`);
    errors += 1;
  }
  keys.add(record.key);
  ids.add(record.tmdbId);
  if (!record.poster || !fs.existsSync(path.join(ROOT, record.poster))) missingPosters += 1;
  if (!record.backdrop || !fs.existsSync(path.join(ROOT, record.backdrop))) missingBackdrops += 1;
  if (!record.title?.en?.trim() || !record.overview?.en?.trim()) {
    console.error(`Missing English title or overview: ${record.key}`);
    missingEnglish += 1;
    errors += 1;
  }
  if (!/[\u0600-\u06ff]/.test(record.title?.fa || '')) {
    console.error(`Missing Persian title: ${record.key}`);
    missingPersianTitles += 1;
    errors += 1;
  }
  if (!/[\u0600-\u06ff]/.test(record.overview?.fa || '')) {
    console.error(`Missing Persian overview: ${record.key}`);
    missingFa += 1;
    errors += 1;
  }
  if (!record.title?.de?.trim() || !record.overview?.de?.trim()) {
    console.error(`Missing German title or overview: ${record.key}`);
    missingGerman += 1;
    errors += 1;
  }
}

const stats = {
  records: records.length,
  movies: records.filter((r) => r.type === 'movie' && !r.animation).length,
  shows: records.filter((r) => r.type === 'tv' && !r.animation).length,
  animation: records.filter((r) => r.animation).length,
  mcu: records.filter((r) => r.mcu).length,
  phases: records.filter((r) => r.phase).length,
  missingPosters,
  missingBackdrops,
  missingFa,
  missingPersianTitles,
  missingEnglish,
  missingGerman,
  errors,
};
console.log(JSON.stringify(stats, null, 2));
process.exit(errors ? 1 : 0);
