/* MARVEL ARCHIVE · DOM rendering */

import {
  t,
  getLang,
  formatNumber,
  formatYear,
  formatRating,
  recordTitle,
  recordTypeLabel,
  universeLabel,
  phaseLabel,
  sagaLabel,
} from './i18n.js';

const WIDE_FEATURED = new Set([
  'avengers-endgame-2019',
  'avengers-infinity-war-2018',
  'spider-man-no-way-home-2021',
  'deadpool-wolverine-2024',
  'fantastic-four-first-steps-2025',
  'spider-man-into-the-spider-verse-2018',
  'spider-man-across-the-spider-verse-2023',
]);

const ARTWORK_POSITIONS = {
  'spider-man-no-way-home-2021': '58% 36%',
  'spider-man-into-the-spider-verse-2018': '50% 28%',
  'spider-man-across-the-spider-verse-2023': '50% 30%',
  'deadpool-wolverine-2024': '50% 32%',
  'fantastic-four-first-steps-2025': '50% 30%',
};

export const artworkPosition = (key) => ARTWORK_POSITIONS[key] || '50% 30%';

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const STAR_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z"/></svg>';

export function cardMarkup(record, { index = 0, wide = false } = {}) {
  const title = recordTitle(record);
  const year = formatYear(record.year);
  const type = recordTypeLabel(record);
  const universe = universeLabel(record.universe);
  const wideClass = wide ? ' card--wide' : '';
  const image = wide ? record.backdropPath || record.posterPath : record.posterPath;
  const typeClass = record.animation ? 'animation' : record.type === 'tv' ? 'tv' : 'movie';
  const poster = image
    ? `<img src="${escapeHtml(image)}" alt="" width="${wide ? 1280 : 500}" height="${wide ? 720 : 750}" loading="${index < 6 ? 'eager' : 'lazy'}" decoding="async">`
    : `<span class="poster-fallback" data-initials="${escapeHtml(record.initials)}" aria-hidden="true"></span>`;
  const rating = record.rating
    ? `<span class="rating-chip" title="${escapeHtml(t('modal.rating'))}">${STAR_ICON}${escapeHtml(formatRating(record.rating))}</span>`
    : '';
  const featured = record.featured
    ? `<span class="featured-chip">${escapeHtml(t('modal.featured'))}</span>`
    : '';

  const body = `<span class="card-body">
    <span class="card-year">${escapeHtml(year)}</span>
    <span class="card-title">${escapeHtml(title)}</span>
    <span class="card-sub"><span class="type-badge type-badge--${typeClass}">${escapeHtml(type)}</span><span class="card-universe">${escapeHtml(universe)}</span></span>
  </span>`;

  return `<button type="button" class="card${wideClass}" data-key="${escapeHtml(record.key)}" aria-label="${escapeHtml(`${title} (${year}) — ${type}, ${universe}. ${t('misc.viewDetails')}`)}">
    <span class="card-media">
      ${poster}
      <span class="card-topline">${rating}${featured}</span>
      ${wide ? '' : body}
      <span class="card-overlay"><span>${escapeHtml(t('misc.viewDetails'))}</span></span>
    </span>
    ${wide ? body : ''}
  </button>`;
}

export function renderGrid(container, records) {
  const signature = `${getLang()}:${records.map((record) => record.key).join(',')}`;
  if (container.dataset.signature === signature) return;
  container.dataset.signature = signature;
  container.getAnimations().forEach((animation) => animation.cancel());
  if (!records.length) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = records.map((record, index) => cardMarkup(record, { index, wide: WIDE_FEATURED.has(record.key) })).join('');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    container.animate([{ opacity: 0.7 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
  }
}

function pickPosters(records, count = 4) {
  return records
    .slice()
    .sort((a, b) => Number(b.featured) - Number(a.featured) || (b.year || 0) - (a.year || 0))
    .slice(0, count);
}

function stripMarkup(records, count = 5) {
  return pickPosters(records, count)
    .map((record) => record.posterPath
      ? `<img src="${escapeHtml(record.posterPath)}" alt="" width="42" height="63" loading="lazy" decoding="async">`
      : '<span class="strip-ph"></span>')
    .join('');
}

export function renderPhases(container, collections, records) {
  const phases = collections?.phases?.length ? collections.phases : [1, 2, 3, 4, 5, 6].map((phase) => ({ phase, count: 0, keys: [] }));
  const maxCount = Math.max(...phases.map((phase) => phase.count || 0), 1);

  container.innerHTML = phases
    .filter((phase) => phase.phase >= 1 && phase.phase <= 6)
    .map((phase) => {
      const percent = Math.round(((phase.count || 0) / maxCount) * 100);
      const saga = phase.phase <= 3 ? t('phases.infinity') : t('phases.multiverse');
      const countLabel = phase.count === 1 ? t('phases.titleOne') : t('phases.titles', { count: formatNumber(phase.count || 0) });
      return `<button type="button" class="phase-card" data-phase="${phase.phase}" aria-label="${escapeHtml(`${phaseLabel(phase.phase)} — ${countLabel}`)}">
        <span class="phase-top">
          <span class="phase-number">${escapeHtml(formatNumber(phase.phase, 'en'))}</span>
          <span class="phase-count">${escapeHtml(countLabel)}</span>
        </span>
        <span class="phase-name">${escapeHtml(t('phases.cardName', { n: formatNumber(phase.phase, 'en') }))}</span>
        <span class="phase-saga">${escapeHtml(saga)}</span>
        <span class="phase-bar" aria-hidden="true"><span style="--p:${percent}%"></span></span>
        <span class="phase-foot"><span>${escapeHtml(t('phases.explore'))}</span><span class="arrow" aria-hidden="true">→</span></span>
      </button>`;
    })
    .join('');
}

const UNIVERSE_ORDER = [
  'MCU',
  'Marvel Television',
  'X-Men Universe',
  "Sony's Spider-Man Universe",
  'Spider-Verse',
  'Raimi Spider-Man Trilogy',
  'The Amazing Spider-Man',
  'Fantastic Four',
  'Blade',
  'Marvel Knights',
  'Ghost Rider',
  'Other Marvel Adaptations',
  'Marvel Animation',
];

const GLOWS = [
  'rgba(47, 191, 130, 0.18)',
  'rgba(93, 160, 126, 0.15)',
  'rgba(201, 168, 90, 0.12)',
  'rgba(47, 191, 130, 0.14)',
  'rgba(126, 160, 141, 0.14)',
  'rgba(214, 180, 106, 0.11)',
  'rgba(47, 191, 130, 0.12)',
];

export function renderUniverses(container, collections, records) {
  const groups = new Map();
  for (const record of records) {
    if (!record.universe) continue;
    if (!groups.has(record.universe)) groups.set(record.universe, []);
    groups.get(record.universe).push(record);
  }

  const ordered = [
    ...UNIVERSE_ORDER.filter((id) => groups.has(id)),
    ...[...groups.keys()].filter((id) => !UNIVERSE_ORDER.includes(id)),
  ];

  container.innerHTML = ordered
    .map((id, index) => {
      const items = groups.get(id);
      return `<button type="button" class="universe-card" data-universe="${escapeHtml(id)}" style="--glow-color:${GLOWS[index % GLOWS.length]}" aria-label="${escapeHtml(`${universeLabel(id)} — ${items.length} ${t('universes.entries', { count: '' }).trim()}`)}">
        <span class="universe-strip" aria-hidden="true">${stripMarkup(items, 5)}</span>
        <span class="universe-kicker">${escapeHtml(t('library.universe'))}</span>
        <span class="universe-title">${escapeHtml(universeLabel(id))}</span>
        <span class="universe-count"><strong>${escapeHtml(formatNumber(items.length))}</strong> ${escapeHtml(t('universes.entries', { count: '' }).trim())}</span>
      </button>`;
    })
    .join('');
}

export function renderFiltersChips(container, state, labels, onRemove) {
  const chips = [];
  const add = (type, label) => chips.push({ type, label });

  if (state.query.trim()) add('query', t('library.chipSearch', { value: state.query.trim() }));
  if (state.type !== 'all') add('type', t('library.chipType', { value: labels.type }));
  if (state.universe !== 'all') add('universe', t('library.chipUniverse', { value: labels.universe }));
  if (state.phase !== 'all') add('phase', t('library.chipPhase', { value: formatNumber(state.phase, 'en') }));
  if (state.year !== 'all') add('year', t('library.chipYear', { value: formatNumber(state.year) }));
  if (state.genre !== 'all') add('genre', t('library.chipGenre', { value: labels.genre }));

  container.innerHTML = chips
    .map((chip) => `<span class="filter-chip">${escapeHtml(chip.label)}<button type="button" data-remove="${chip.type}" aria-label="${escapeHtml(t('library.removeFilter', { value: chip.label }))}">×</button></span>`)
    .join('');

  container.querySelectorAll('button[data-remove]').forEach((button) => {
    button.addEventListener('click', () => onRemove(button.dataset.remove));
  });
}

export { WIDE_FEATURED };
