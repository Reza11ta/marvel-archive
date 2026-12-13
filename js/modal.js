/* MARVEL ARCHIVE · detail modal */

import {
  t,
  formatYear,
  formatRating,
  formatRuntime,
  formatNumber,
  recordTitle,
  recordOverview,
  recordTypeLabel,
  universeLabel,
  phaseLabel,
  genreLabel,
  franchiseLabel,
  chronoLabel,
} from './i18n.js';
import { escapeHtml, artworkPosition } from './render.js';

const STAR = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z"/></svg>';

let dialog;
let shell;
let backdrop;
let posterWrap;
let fields;
let lastFocused = null;
let closeHandler = null;

export function initModal({ onClose } = {}) {
  dialog = document.getElementById('detail-dialog');
  if (!dialog) return null;
  closeHandler = onClose;
  shell = dialog.querySelector('.modal-shell');
  backdrop = document.getElementById('modal-backdrop');
  posterWrap = dialog.querySelector('.modal-poster-wrap');
  fields = {
    eyebrow: document.getElementById('modal-universe'),
    title: document.getElementById('modal-title'),
    original: document.getElementById('modal-original'),
    meta: document.getElementById('modal-meta'),
    genres: document.getElementById('modal-genres'),
    overview: document.getElementById('modal-overview'),
    facts: document.getElementById('modal-facts'),
    castWrap: document.getElementById('modal-cast-wrap'),
    cast: document.getElementById('modal-cast'),
  };

  dialog.querySelector('.modal-close')?.addEventListener('click', closeModal);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeModal();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    const focusTarget = lastFocused?.isConnected
      ? lastFocused
      : [...document.querySelectorAll('.card[data-key]')].find((card) => card.dataset.key === dialog.dataset.key);
    focusTarget?.focus();
    lastFocused = null;
    closeHandler?.();
  });

  return { open: openModal, close: closeModal, isOpen: () => Boolean(dialog?.open), refresh: refreshModal };
}

function fact(label, value) {
  if (!value) return '';
  return `<div class="fact"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`;
}

function populate(record) {
  const title = recordTitle(record);
  const type = recordTypeLabel(record);
  const universe = universeLabel(record.universe);
  const overview = recordOverview(record);

  const image = record.backdropPath || record.posterPath;
  backdrop.style.objectPosition = artworkPosition(record.key);
  if (image) {
    backdrop.src = image;
    backdrop.alt = '';
    backdrop.hidden = false;
  } else {
    backdrop.removeAttribute('src');
    backdrop.hidden = true;
  }

  if (record.posterPath) {
    posterWrap.innerHTML = `<img id="modal-poster" class="modal-poster" src="${escapeHtml(record.posterPath)}" alt="" width="500" height="750" loading="eager" decoding="async">`;
  } else {
    posterWrap.innerHTML = `<div class="modal-missing">${escapeHtml(title)}</div>`;
  }

  fields.eyebrow.textContent = [universe, record.phase ? phaseLabel(record.phase) : '', type].filter(Boolean).join(' · ');
  fields.title.textContent = title;

  const original = record.title?.original || '';
  fields.original.textContent = original && original !== title ? `${t('modal.original')}: ${original}` : '';
  fields.original.hidden = !fields.original.textContent;

  const meta = [];
  meta.push(`<span class="meta-pill">${escapeHtml(formatYear(record.year))}</span>`);
  if (record.runtime) {
    meta.push(`<span class="meta-pill">${escapeHtml(formatRuntime(record.runtime))}</span>`);
  } else if (record.seasons) {
    meta.push(`<span class="meta-pill">${escapeHtml(t('modal.seasonCount', { n: formatNumber(record.seasons) }))}</span>`);
  }
  if (record.episodes) {
    meta.push(`<span class="meta-pill">${escapeHtml(t('modal.episodeCount', { n: formatNumber(record.episodes) }))}</span>`);
  }
  if (record.rating) {
    meta.push(`<span class="meta-pill meta-pill--rating">${STAR}${escapeHtml(t('misc.rating'))} ${escapeHtml(formatRating(record.rating))}</span>`);
  }
  if (record.featured) {
    meta.push(`<span class="meta-pill">${escapeHtml(t('modal.featured'))}</span>`);
  }
  fields.meta.innerHTML = meta.join('');

  fields.genres.innerHTML = (record.genres || [])
    .map((genre) => `<span class="genre-chip">${escapeHtml(genreLabel(genre))}</span>`)
    .join('');
  fields.genres.hidden = !record.genres?.length;

  fields.overview.textContent = overview || t('modal.noOverview');

  const facts = [];
  if (record.directors?.length) {
    facts.push(fact(record.type === 'tv' ? t('modal.creator') : t('modal.director'), record.directors.join(', ')));
  }
  facts.push(fact(t('modal.release'), formatYear(record.year)));
  if (record.runtime) facts.push(fact(t('modal.runtime'), formatRuntime(record.runtime)));
  if (record.type === 'tv') {
    facts.push(fact(t('modal.seasons'), record.seasons ? formatNumber(record.seasons) : '—'));
    facts.push(fact(t('modal.episodes'), record.episodes ? formatNumber(record.episodes) : '—'));
    if (record.episodeRuntime) facts.push(fact(t('modal.episodeRuntime'), formatRuntime(record.episodeRuntime)));
  }
  if (record.chronoGroup) facts.push(fact(t('modal.timeline'), chronoLabel(record.chronoGroup)));
  facts.push(fact(t('modal.universe'), universe));
  if (record.franchise && record.franchise !== record.universe && record.franchise !== 'Marvel Cinematic Universe') facts.push(fact(t('modal.franchise'), franchiseLabel(record.franchise)));
  if (record.phase) facts.push(fact(t('modal.phase'), phaseLabel(record.phase)));
  fields.facts.innerHTML = facts.join('');

  const cast = (record.cast || []).slice(0, 8);
  fields.castWrap.hidden = !cast.length;
  fields.cast.innerHTML = cast
    .map((person) => `<li>${escapeHtml(person.name)}${person.character ? ` <span>${escapeHtml(person.character)}</span>` : ''}</li>`)
    .join('');

}

export function openModal(record) {
  if (!dialog || !record) return;
  if (!dialog.open) {
    lastFocused = document.activeElement;
    populate(record);
    dialog.dataset.key = record.key;
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    shell?.scrollTo({ top: 0, behavior: 'auto' });
    requestAnimationFrame(() => dialog.querySelector('.modal-close')?.focus());
  } else {
    populate(record);
    dialog.dataset.key = record.key;
    shell?.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function closeModal() {
  if (dialog?.open) dialog.close();
}

export function refreshModal(byKey) {
  if (!dialog?.open) return;
  const record = byKey?.get(dialog.dataset.key);
  if (record) populate(record);
}



