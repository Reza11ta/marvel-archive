/* MARVEL ARCHIVE · application */

import {
  getLang,
  setLang,
  applyStaticTranslations,
  t,
  formatNumber,
  recordTypeLabel,
  universeLabel,
  genreLabel,
  phaseLabel,
} from './i18n.js';
import { loadArchive, buildStats, normalizeText } from './data.js';
import {
  renderGrid,
  renderPhases,
  renderUniverses,
  renderAnimationRail,
  renderFiltersChips,
  escapeHtml,
} from './render.js';
import { initModal } from './modal.js';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const state = {
  lang: getLang(),
  records: [],
  byKey: new Map(),
  meta: null,
  collections: null,
  years: [],
  genres: [],
  query: '',
  type: 'all',
  universe: 'all',
  phase: 'all',
  year: 'all',
  genre: 'all',
  sort: 'release',
  visible: [],
  ready: false,
};

const elements = {};
const modal = initModal({ onClose: handleModalClose });
let searchTimer = null;
let toastTimer = null;
let lastRandomKey = '';

function cacheElements() {
  elements.search = $('#search');
  elements.searchClear = $('#search-clear');
  elements.typeTabs = $$('.type-tabs button');
  elements.universe = $('#filter-universe');
  elements.phase = $('#filter-phase');
  elements.year = $('#filter-year');
  elements.genre = $('#filter-genre');
  elements.sort = $('#sort-by');
  elements.reset = $('#reset-filters');
  elements.emptyReset = $('#empty-reset');
  elements.retry = $('#retry-load');
  elements.grid = $('#card-grid');
  elements.empty = $('#empty-state');
  elements.error = $('#error-state');
  elements.results = $('#results-count');
  elements.activeFilters = $('#active-filters');
  elements.phaseGrid = $('#phase-grid');
  elements.universeGrid = $('#universe-grid');
  elements.animationRail = $('#animation-rail');
  elements.random = $('#random-title');
  elements.menuToggle = $('.menu-toggle');
  elements.nav = $('#main-nav');
  elements.langButtons = $$('.lang-switch button');
  elements.stats = $$('[data-stat]');
  elements.toast = $('#toast');
  elements.header = $('.site-header');
  elements.footerYear = $('#footer-year');
}

function debounce(fn, wait) {
  return (...args) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => fn(...args), wait);
  };
}

function showToast(message) {
  if (!elements.toast) return;
  elements.toast.textContent = message;
  elements.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    elements.toast.hidden = true;
  }, 2800);
}

function updateLangButtons() {
  for (const button of elements.langButtons) {
    const active = button.dataset.lang === state.lang;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }
}

function animateStat(element, target) {
  if (!element) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || target < 5) {
    element.textContent = formatNumber(target);
    return;
  }
  const start = performance.now();
  const duration = 900;
  const from = 0;
  const step = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = formatNumber(Math.round(from + (target - from) * eased));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function updateStats() {
  const stats = buildStats(state.records);
  const values = { total: stats.total, movies: stats.movies, shows: stats.shows, animation: stats.animation, mcu: stats.mcu };
  for (const element of elements.stats) {
    const key = element.dataset.stat;
    if (key in values) animateStat(element, values[key]);
  }
  const counts = {
    all: stats.total,
    movie: stats.movies,
    tv: stats.shows,
    animation: stats.animation,
  };
  $$('[data-count]').forEach((element) => {
    element.textContent = formatNumber(counts[element.dataset.count] || 0);
  });
  if (elements.footerYear) elements.footerYear.textContent = new Date().getFullYear();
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

function universeSort(a, b) {
  const ia = UNIVERSE_ORDER.indexOf(a.id);
  const ib = UNIVERSE_ORDER.indexOf(b.id);
  return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || b.count - a.count;
}

function setSelectOptions(select, options, value) {
  select.innerHTML = options
    .map((option) => `<option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`)
    .join('');
  const exists = options.some((option) => String(option.value) === String(value));
  select.value = exists ? String(value) : String(options[0]?.value ?? 'all');
  return select.value;
}

function populateFilters() {
  if (!state.ready) return;

  const universes = (state.collections?.universes || []).slice().sort(universeSort);
  const universeOptions = [{ value: 'all', label: t('filter.allUniverses') }, ...universes.map((item) => ({
    value: item.id,
    label: `${universeLabel(item.id)} (${formatNumber(item.count)})`,
  }))];
  state.universe = setSelectOptions(elements.universe, universeOptions, state.universe);

  const phaseSource = state.collections?.phases?.length
    ? state.collections.phases
    : [1, 2, 3, 4, 5, 6].map((phase) => ({ phase, count: 0 }));
  const phaseOptions = [
    { value: 'all', label: t('filter.allPhases') },
    ...phaseSource.map((item) => ({ value: String(item.phase), label: `${phaseLabel(item.phase)} (${formatNumber(item.count)})` })),
  ];
  state.phase = setSelectOptions(elements.phase, phaseOptions, state.phase);

  const yearOptions = [{ value: 'all', label: t('filter.allYears') }, ...state.years.map((year) => ({ value: String(year), label: String(year) }))];
  state.year = setSelectOptions(elements.year, yearOptions, state.year);

  const genreOptions = [
    { value: 'all', label: t('filter.allGenres') },
    ...state.genres
      .slice()
      .sort((a, b) => genreLabel(a).localeCompare(genreLabel(b), state.lang === 'fa' ? 'fa' : 'en'))
      .map((genre) => ({ value: genre, label: genreLabel(genre) })),
  ];
  state.genre = setSelectOptions(elements.genre, genreOptions, state.genre);

  elements.sort.value = state.sort;
}

function syncControls() {
  if (elements.search) {
    elements.search.value = state.query;
    elements.searchClear.hidden = !state.query;
  }
  for (const button of elements.typeTabs) {
    button.setAttribute('aria-selected', String(button.dataset.type === state.type));
  }
  if (state.ready) {
    elements.universe.value = state.universe;
    elements.phase.value = state.phase;
    elements.year.value = state.year;
    elements.genre.value = state.genre;
    elements.sort.value = state.sort;
  }
}

function filteredRecords() {
  const tokens = normalizeText(state.query).split(' ').filter(Boolean);
  return state.records.filter((record) => {
    if (state.type === 'movie' && (record.type !== 'movie' || record.animation)) return false;
    if (state.type === 'tv' && (record.type !== 'tv' || record.animation)) return false;
    if (state.type === 'animation' && !record.animation) return false;
    if (state.universe !== 'all' && record.universe !== state.universe) return false;
    if (state.phase !== 'all' && String(record.phase) !== String(state.phase)) return false;
    if (state.year !== 'all' && String(record.year) !== String(state.year)) return false;
    if (state.genre !== 'all' && !record.genres.includes(state.genre)) return false;
    if (tokens.length && !tokens.every((token) => record.searchText.includes(token))) return false;
    return true;
  });
}

function sortedRecords(records) {
  const list = records.slice();
  const byDate = (a, b) => String(a.releaseDate || a.year).localeCompare(String(b.releaseDate || b.year));
  const byRating = (a, b) => (b.rating || 0) - (a.rating || 0);

  switch (state.sort) {
    case 'chrono':
      return list.sort((a, b) => {
        const ca = a.chronoOrder ?? 100000 + (a.releaseOrder || 0);
        const cb = b.chronoOrder ?? 100000 + (b.releaseOrder || 0);
        return ca - cb || byDate(a, b);
      });
    case 'newest':
      return list.sort((a, b) => byDate(b, a) || byRating(a, b));
    case 'oldest':
      return list.sort((a, b) => byDate(a, b) || byRating(b, a));
    case 'rating':
      return list.sort((a, b) => byRating(a, b) || byDate(b, a));
    case 'release':
    default:
      return list.sort((a, b) => (a.releaseOrder || 0) - (b.releaseOrder || 0) || byDate(a, b));
  }
}

function typeLabelFor(value) {
  if (value === 'movie') return t('library.movies');
  if (value === 'tv') return t('library.series');
  if (value === 'animation') return t('library.animation');
  return t('library.all');
}

function updateLibrary({ scroll = false } = {}) {
  if (!state.ready) return;
  state.visible = sortedRecords(filteredRecords());

  renderGrid(elements.grid, state.visible);
  elements.grid.hidden = state.visible.length === 0;
  elements.empty.hidden = state.visible.length !== 0;

  const total = state.records.length;
  const visible = state.visible.length;
  if (!visible) {
    elements.results.innerHTML = t('library.resultsOne', {}) && total === 1
      ? t('library.resultsOne')
      : t('library.results', { count: formatNumber(0) });
  } else if (visible === total) {
    elements.results.innerHTML = total === 1
      ? t('library.resultsOne')
      : t('library.results', { count: `<strong>${formatNumber(total)}</strong>` });
  } else {
    elements.results.innerHTML = t('library.showing', {
      visible: `<strong>${formatNumber(visible)}</strong>`,
      total: formatNumber(total),
    });
  }

  renderFiltersChips(elements.activeFilters, state, {
    type: typeLabelFor(state.type),
    universe: state.universe === 'all' ? '' : universeLabel(state.universe),
    genre: state.genre === 'all' ? '' : genreLabel(state.genre),
  }, removeFilter);

  syncUrl();
  if (scroll) scrollToLibrary();
}

function removeFilter(type) {
  if (type === 'query') {
    state.query = '';
    elements.search.value = '';
    elements.searchClear.hidden = true;
  }
  if (type === 'type') state.type = 'all';
  if (type === 'universe') state.universe = 'all';
  if (type === 'phase') state.phase = 'all';
  if (type === 'year') state.year = 'all';
  if (type === 'genre') state.genre = 'all';
  elements.universe.value = state.universe;
  elements.phase.value = state.phase;
  elements.year.value = state.year;
  elements.genre.value = state.genre;
  syncControls();
  updateLibrary();
}

function resetFilters({ scroll = false } = {}) {
  state.query = '';
  state.type = 'all';
  state.universe = 'all';
  state.phase = 'all';
  state.year = 'all';
  state.genre = 'all';
  state.sort = 'release';
  if (elements.search) elements.search.value = '';
  if (elements.searchClear) elements.searchClear.hidden = true;
  syncControls();
  updateLibrary({ scroll });
}

function syncUrl() {
  const params = new URLSearchParams();
  if (state.query.trim()) params.set('q', state.query.trim());
  if (state.type !== 'all') params.set('type', state.type);
  if (state.universe !== 'all') params.set('universe', state.universe);
  if (state.phase !== 'all') params.set('phase', state.phase);
  if (state.year !== 'all') params.set('year', state.year);
  if (state.genre !== 'all') params.set('genre', state.genre);
  if (state.sort !== 'release') params.set('sort', state.sort);
  const query = params.toString();
  const hash = location.hash.startsWith('#title=') ? location.hash : '';
  history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${hash}`);
}

function readUrlState() {
  const params = new URLSearchParams(location.search);
  const type = params.get('type');
  if (['all', 'movie', 'tv', 'animation'].includes(type)) state.type = type;
  const sort = params.get('sort');
  if (['release', 'chrono', 'newest', 'oldest', 'rating'].includes(sort)) state.sort = sort;
  state.query = params.get('q') || '';
  state.universe = params.get('universe') || 'all';
  state.phase = params.get('phase') || 'all';
  state.year = params.get('year') || 'all';
  state.genre = params.get('genre') || 'all';
}

function scrollToLibrary() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#library')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

function openRecord(record) {
  if (!record) return;
  modal.open(record);
  history.replaceState(null, '', `${location.pathname}${location.search}#title=${encodeURIComponent(record.key)}`);
}

function handleModalClose() {
  if (location.hash.startsWith('#title=')) {
    history.replaceState(null, '', `${location.pathname}${location.search}`);
  }
}

function handleHash() {
  const match = location.hash.match(/^#title=(.+)$/);
  if (!match) return;
  const record = state.byKey.get(decodeURIComponent(match[1]));
  if (record) setTimeout(() => modal.open(record), 220);
}

function renderSections() {
  renderPhases(elements.phaseGrid, state.collections, state.records);
  renderUniverses(elements.universeGrid, state.collections, state.records);
  renderAnimationRail(elements.animationRail, state.records);
}

function changeLanguage(lang) {
  if (lang === state.lang) return;
  state.lang = lang === 'fa' ? 'fa' : 'en';
  setLang(state.lang);
  applyStaticTranslations();
  updateLangButtons();
  populateFilters();
  renderSections();
  updateLibrary();
  modal.refresh(state.byKey);
}

function applyRandom() {
  if (!state.ready || !state.records.length) {
    showToast(t('misc.randomFail'));
    return;
  }
  let record = state.records[Math.floor(Math.random() * state.records.length)];
  if (state.records.length > 1) {
    let guard = 0;
    while (record.key === lastRandomKey && guard < 6) {
      record = state.records[Math.floor(Math.random() * state.records.length)];
      guard += 1;
    }
  }
  lastRandomKey = record.key;
  openRecord(record);
}

function bindEvents() {
  elements.search.addEventListener('input', debounce(() => {
    state.query = elements.search.value.trim();
    elements.searchClear.hidden = !state.query;
    updateLibrary();
  }, 130));

  elements.search.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && elements.search.value) {
      elements.search.value = '';
      state.query = '';
      elements.searchClear.hidden = true;
      updateLibrary();
    }
  });

  elements.searchClear.addEventListener('click', () => {
    elements.search.value = '';
    state.query = '';
    elements.searchClear.hidden = true;
    elements.search.focus();
    updateLibrary();
  });

  for (const button of elements.typeTabs) {
    button.addEventListener('click', () => {
      state.type = button.dataset.type;
      syncControls();
      updateLibrary();
    });
  }

  elements.universe.addEventListener('change', () => {
    state.universe = elements.universe.value;
    updateLibrary();
  });
  elements.phase.addEventListener('change', () => {
    state.phase = elements.phase.value;
    updateLibrary();
  });
  elements.year.addEventListener('change', () => {
    state.year = elements.year.value;
    updateLibrary();
  });
  elements.genre.addEventListener('change', () => {
    state.genre = elements.genre.value;
    updateLibrary();
  });
  elements.sort.addEventListener('change', () => {
    state.sort = elements.sort.value;
    updateLibrary();
  });

  elements.reset.addEventListener('click', () => resetFilters());
  elements.emptyReset.addEventListener('click', () => resetFilters());
  elements.retry.addEventListener('click', () => load());

  elements.grid.addEventListener('click', (event) => {
    const card = event.target.closest('.card[data-key]');
    if (card) openRecord(state.byKey.get(card.dataset.key));
  });

  elements.animationRail.addEventListener('click', (event) => {
    const card = event.target.closest('.card[data-key]');
    if (card) openRecord(state.byKey.get(card.dataset.key));
  });

  elements.phaseGrid.addEventListener('click', (event) => {
    const card = event.target.closest('[data-phase]');
    if (!card) return;
    state.phase = card.dataset.phase;
    state.type = 'all';
    state.universe = 'all';
    state.query = '';
    elements.search.value = '';
    elements.searchClear.hidden = true;
    syncControls();
    updateLibrary({ scroll: true });
  });

  elements.universeGrid.addEventListener('click', (event) => {
    const card = event.target.closest('[data-universe]');
    if (!card) return;
    state.universe = card.dataset.universe;
    state.phase = 'all';
    state.type = 'all';
    state.query = '';
    elements.search.value = '';
    elements.searchClear.hidden = true;
    syncControls();
    updateLibrary({ scroll: true });
  });

  elements.random.addEventListener('click', applyRandom);

  for (const button of elements.langButtons) {
    button.addEventListener('click', () => changeLanguage(button.dataset.lang));
  }

  elements.menuToggle.addEventListener('click', () => {
    const open = elements.nav.classList.toggle('is-open');
    elements.menuToggle.setAttribute('aria-expanded', String(open));
  });

  elements.nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      elements.nav.classList.remove('is-open');
      elements.menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('click', (event) => {
    if (!elements.nav.classList.contains('is-open')) return;
    if (!event.target.closest('.site-header')) {
      elements.nav.classList.remove('is-open');
      elements.menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && elements.nav.classList.contains('is-open')) {
      elements.nav.classList.remove('is-open');
      elements.menuToggle.setAttribute('aria-expanded', 'false');
    }
    if (event.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '') && !document.activeElement?.isContentEditable) {
      event.preventDefault();
      elements.search.focus();
    }
  });

  window.addEventListener('scroll', () => {
    elements.header.classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });
}

function initReveal() {
  const elementsToReveal = $$('.reveal');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elementsToReveal.forEach((element) => element.classList.add('in-view'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.01, rootMargin: '0px 0px 20% 0px' });
  elementsToReveal.forEach((element) => observer.observe(element));
}

function initScrollSpy() {
  const links = $$('.main-nav a');
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (!sections.length) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of links) {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      }
    }
  }, { rootMargin: '-38% 0px -55% 0px', threshold: 0 });
  sections.forEach((section) => observer.observe(section));
}

async function load() {
  elements.error.hidden = true;
  elements.empty.hidden = true;
  elements.grid.hidden = false;
  try {
    const archive = await loadArchive();
    state.records = archive.records;
    state.byKey = archive.byKey;
    state.meta = archive.meta;
    state.collections = archive.collections;
    state.years = archive.years;
    state.genres = archive.genres;
    state.ready = true;
    updateStats();
    populateFilters();
    syncControls();
    renderSections();
    updateLibrary();
    handleHash();
  } catch (error) {
    console.error(error);
    state.ready = false;
    elements.grid.innerHTML = '';
    elements.grid.hidden = true;
    elements.empty.hidden = true;
    elements.error.hidden = false;
    showToast(t('misc.retryFailed'));
  }
}

function init() {
  cacheElements();
  setLang(state.lang);
  applyStaticTranslations();
  updateLangButtons();
  readUrlState();
  bindEvents();
  initReveal();
  initScrollSpy();
  load();
}

init();

