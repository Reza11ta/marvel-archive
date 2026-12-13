/* MARVEL ARCHIVE · bilingual dictionary and formatting helpers */

const STORAGE_KEY = 'marvel-archive-lang';

const STRINGS = {
  en: {
    'a11y.skip': 'Skip to library',
    'intro.random': "Random title",
    'library.kicker': 'The collection',
    'library.title': 'Every story. One archive.',
    'library.subtitle': "Movies, series and animation. Search the archive or open a title for details.",
    'library.searchLabel': 'Search titles',
    'library.searchPlaceholder': 'Search by title, cast or universe…',
    'library.clearSearch': 'Clear search',
    'library.all': 'All',
    'library.movies': "Movies",
    'library.series': "TV series",
    'library.animation': 'Animation',
    'library.universe': 'Universe',
    'library.phase': 'MCU phase',
    'library.year': 'Release year',
    'library.genre': 'Genre',
    'library.sort': 'Sort by',
    'library.reset': "Clear all",
    'library.results': '{count} titles',
    'library.resultsOne': '1 title',
    'library.showing': 'Showing {visible} of {total}',
    'library.emptyTitle': "No matching titles",
    'library.emptyText': "Try another search or clear your filters.",
    'library.resetFilters': 'Reset filters',
    'library.errorTitle': "Could not load the archive",
    'library.errorText': 'The local JSON files are missing or blocked. Run the project through a local web server and try again.',
    'library.retry': 'Retry',
    'library.chipSearch': 'Search: “{value}”',
    'library.chipType': 'Type: {value}',
    'library.chipUniverse': 'Universe: {value}',
    'library.chipPhase': 'Phase {value}',
    'library.chipYear': 'Year: {value}',
    'library.chipGenre': 'Genre: {value}',
    'phases.kicker': "Marvel Cinematic Universe",
    'phases.title': "MCU phases",
    'phases.subtitle': "Choose a phase to browse its live-action MCU titles.",
    'phases.cardName': 'Phase {n}',
    'phases.infinity': 'The Infinity Saga',
    'phases.multiverse': 'The Multiverse Saga',
    'phases.titles': '{count} titles',
    'phases.titleOne': '1 title',
    'phases.explore': "Browse phase",
    'universes.kicker': "Marvel worlds",
    'universes.title': "Universes",
    'universes.subtitle': "Choose a universe to filter the library.",
    'universes.entries': '{count} titles',
    'universes.explore': 'Explore universe',
    'modal.cast': 'Main cast',
    'modal.close': 'Close details',
    'modal.original': 'Original title',
    'modal.director': 'Directed by',
    'modal.creator': "Creator",
    'modal.runtime': 'Runtime',
    'modal.episodes': 'Episodes',
    'modal.seasons': 'Seasons',
    'modal.episodeRuntime': 'Episode length',
    'modal.release': 'Released',
    'modal.universe': 'Universe',
    'modal.phase': 'MCU phase',
    'modal.timeline': 'Timeline',
    'modal.franchise': "Collection",
    'modal.rating': 'TMDB rating',
    'modal.imdb': 'IMDb',
    'modal.minutes': '{n} min',
    'modal.hoursMinutes': '{h}h {m}m',
    'modal.seasonCount': '{n} seasons',
    'modal.seasonOne': '1 season',
    'modal.episodeCount': '{n} episodes',
    'modal.noOverview': 'No synopsis is available for this title yet.',
    'modal.featured': 'Featured',
    'footer.tmdb': 'This product uses the TMDB API but is not endorsed or certified by TMDB.',
    'sort.release': 'Release order',
    'sort.chrono': "Story timeline",
    'sort.newest': 'Newest first',
    'sort.oldest': 'Oldest first',
    'sort.rating': 'Highest rated',
    'type.movie': "Movie",
    'type.series': "TV series",
    'type.animation': 'Animation',
    'type.special': "Special presentation",
    'filter.allUniverses': 'All universes',
    'filter.allPhases': 'All phases',
    'filter.allYears': 'All years',
    'filter.allGenres': 'All genres',
    'filter.allTypes': 'All types',
    'misc.viewDetails': 'View details',
    'misc.rating': 'TMDB',
    'misc.loading': 'Loading archive…',
    'misc.retryFailed': 'Could not load the archive. Check the local data files.',
    'misc.noData': '—',
    'misc.featured': 'Featured',
    'misc.randomFail': 'The archive is still loading.',
    'library.type': 'Production type',
    'library.removeFilter': 'Remove {value}',
  },
  fa: {
    'a11y.skip': "رفتن به آرشیو",
    'intro.random': "انتخاب تصادفی",
    'library.kicker': 'مجموعه',
    'library.title': 'هر داستان. یک آرشیو.',
    'library.subtitle': "فیلم، سریال و انیمیشن؛ در آرشیو جست‌وجو کنید و جزئیات هر اثر را ببینید.",
    'library.searchLabel': "جست‌وجو در آرشیو",
    'library.searchPlaceholder': "نام اثر، بازیگر یا دنیا را جست‌وجو کنید…",
    'library.clearSearch': 'پاک کردن جست‌وجو',
    'library.all': 'همه',
    'library.movies': 'فیلم‌ها',
    'library.series': 'سریال‌ها',
    'library.animation': 'انیمیشن',
    'library.universe': 'دنیا',
    'library.phase': "فاز مارول",
    'library.year': 'سال انتشار',
    'library.genre': 'ژانر',
    'library.sort': "مرتب‌سازی",
    'library.reset': "پاک کردن همه",
    'library.results': "{count} اثر",
    'library.resultsOne': "۱ اثر",
    'library.showing': 'نمایش {visible} از {total}',
    'library.emptyTitle': "اثری پیدا نشد",
    'library.emptyText': "عبارت دیگری را جست‌وجو کنید یا فیلترها را پاک کنید.",
    'library.resetFilters': 'پاک کردن فیلترها',
    'library.errorTitle': "آرشیو بارگذاری نشد",
    'library.errorText': "اطلاعات آرشیو در دسترس نیست. سایت را با سرور محلی اجرا کنید و دوباره تلاش کنید.",
    'library.retry': 'تلاش دوباره',
    'library.chipSearch': 'جست‌وجو: «{value}»',
    'library.chipType': 'نوع: {value}',
    'library.chipUniverse': 'دنیا: {value}',
    'library.chipPhase': 'فاز {value}',
    'library.chipYear': 'سال: {value}',
    'library.chipGenre': 'ژانر: {value}',
    'phases.kicker': "دنیای سینمایی مارول",
    'phases.title': "فازهای مارول",
    'phases.subtitle': "یک فاز را انتخاب کنید تا آثار غیرانیمیشنی آن را ببینید.",
    'phases.cardName': 'فاز {n}',
    'phases.infinity': "حماسهٔ بی‌نهایت",
    'phases.multiverse': "حماسهٔ چندجهانی",
    'phases.titles': "{count} اثر",
    'phases.titleOne': "۱ اثر",
    'phases.explore': "دیدن آثار",
    'universes.kicker': "دنیاهای مارول",
    'universes.title': "دنیاها",
    'universes.subtitle': "یک دنیا را انتخاب کنید تا آثارش را در آرشیو ببینید.",
    'universes.entries': "{count} اثر",
    'universes.explore': "دیدن آثار",
    'modal.cast': 'بازیگران اصلی',
    'modal.close': 'بستن جزئیات',
    'modal.original': "نام اصلی",
    'modal.director': 'کارگردان',
    'modal.creator': "سازنده",
    'modal.runtime': "مدت زمان",
    'modal.episodes': 'قسمت‌ها',
    'modal.seasons': 'فصل‌ها',
    'modal.episodeRuntime': 'مدت هر قسمت',
    'modal.release': "سال انتشار",
    'modal.universe': 'دنیا',
    'modal.phase': "فاز مارول",
    'modal.timeline': 'خط زمانی',
    'modal.franchise': "مجموعه",
    'modal.rating': 'امتیاز TMDB',
    'modal.imdb': 'IMDb',
    'modal.minutes': '{n} دقیقه',
    'modal.hoursMinutes': '{h} ساعت و {m} دقیقه',
    'modal.seasonCount': '{n} فصل',
    'modal.seasonOne': '۱ فصل',
    'modal.episodeCount': '{n} قسمت',
    'modal.noOverview': "خلاصهٔ داستان هنوز در دسترس نیست.",
    'modal.featured': "برگزیده",
    'footer.tmdb': "این محصول از API تی‌ام‌دی‌بی استفاده می‌کند، اما TMDB آن را تأیید نکرده است.",
    'sort.release': 'ترتیب انتشار',
    'sort.chrono': "ترتیب داستانی",
    'sort.newest': 'جدیدترین',
    'sort.oldest': 'قدیمی‌ترین',
    'sort.rating': 'بالاترین امتیاز',
    'type.movie': 'فیلم',
    'type.series': 'سریال',
    'type.animation': 'انیمیشن',
    'type.special': "ویژه‌برنامه",
    'filter.allUniverses': 'همه دنیاها',
    'filter.allPhases': 'همه فازها',
    'filter.allYears': 'همه سال‌ها',
    'filter.allGenres': 'همه ژانرها',
    'filter.allTypes': 'همه انواع',
    'misc.viewDetails': "دیدن جزئیات",
    'misc.rating': 'TMDB',
    'misc.loading': 'در حال بارگذاری آرشیو…',
    'misc.retryFailed': "اطلاعات آرشیو بارگذاری نشد. دوباره تلاش کنید.",
    'misc.noData': '—',
    'misc.featured': "برگزیده",
    'misc.randomFail': 'آرشیو هنوز در حال بارگذاری است.',
    'library.type': 'نوع اثر',
    'library.removeFilter': 'حذف {value}',
  },
};

const UNIVERSE_LABELS = {
  'MCU': { en: 'Marvel Cinematic Universe', fa: 'دنیای سینمایی مارول' },
  'Marvel Television': { en: 'Marvel Television', fa: 'تلویزیون مارول' },
  'X-Men Universe': { en: 'X-Men Universe', fa: 'دنیای مردان ایکس' },
  "Sony's Spider-Man Universe": { en: "Sony's Spider-Man Universe", fa: 'دنیای مرد عنکبوتی سونی' },
  'Spider-Verse': { en: 'Spider-Verse', fa: 'اسپایدرورس' },
  'Raimi Spider-Man Trilogy': { en: 'Raimi Spider-Man Trilogy', fa: 'سه‌گانه سم ریمی' },
  'The Amazing Spider-Man': { en: 'The Amazing Spider-Man', fa: 'مرد عنکبوتی شگفت‌انگیز' },
  'Fantastic Four': { en: 'Fantastic Four', fa: 'چهار شگفت‌انگیز' },
  'Blade': { en: 'Blade', fa: 'بلید' },
  'Marvel Knights': { en: 'Marvel Knights', fa: 'شوالیه‌های مارول' },
  'Ghost Rider': { en: 'Ghost Rider', fa: 'گوست رایدر' },
  'Other Marvel Adaptations': { en: 'Other Marvel Adaptations', fa: 'اقتباس‌های دیگر مارول' },
  'Marvel Animation': { en: 'Marvel Animation', fa: 'انیمیشن مارول' },
};

const CATEGORY_LABELS = {
  'MCU': { en: 'MCU', fa: 'MCU' },
  'X-Men Universe': { en: 'X-Men Universe', fa: 'دنیای مردان ایکس' },
  'Sony Spider-Man Universe': { en: 'Sony Spider-Man', fa: 'مرد عنکبوتی سونی' },
  'Spider-Verse': { en: 'Spider-Verse', fa: 'اسپایدرورس' },
  'Other Marvel Adaptations': { en: 'Other Marvel', fa: 'اقتباس‌های دیگر مارول' },
  'Marvel Animation': { en: 'Marvel Animation', fa: 'انیمیشن مارول' },
};

const GENRE_LABELS = {
  Action: 'اکشن',
  Adventure: 'ماجراجویی',
  'Science Fiction': 'علمی‌تخیلی',
  Fantasy: 'فانتزی',
  Drama: 'درام',
  Thriller: 'دلهره‌آور',
  Animation: 'انیمیشن',
  Comedy: 'کمدی',
  Crime: 'جنایی',
  Mystery: 'مرموز',
  Horror: 'ترسناک',
  Family: 'خانوادگی',
  Romance: 'عاشقانه',
  War: 'جنگی',
  History: 'تاریخی',
  'TV Movie': 'فیلم تلویزیونی',
  Western: 'وسترن',
  Music: 'موسیقی',
  'Action & Adventure': 'اکشن و ماجراجویی',
  'Sci-Fi & Fantasy': 'علمی‌تخیلی و فانتزی',
  'Kids': 'کودکان',
  'Documentary': 'مستند',
};


const FRANCHISE_LABELS = {
  'Raimi Trilogy': { en: 'Raimi Trilogy', fa: 'سه‌گانه ریمی' },
  'Amazing Spider-Man': { en: 'Amazing Spider-Man', fa: 'مرد عنکبوتی شگفت‌انگیز' },
  'Fantastic Four': { en: 'Fantastic Four', fa: 'چهار شگفت‌انگیز' },
  'Blade': { en: 'Blade', fa: 'بلید' },
  'Marvel Knights': { en: 'Marvel Knights', fa: 'شوالیه‌های مارول' },
  'Ghost Rider': { en: 'Ghost Rider', fa: 'گوست رایدر' },
  'X-Men Television': { en: 'X-Men Television', fa: 'تلویزیون مردان ایکس' },
  'X-Men Animation': { en: 'X-Men Animation', fa: 'انیمیشن مردان ایکس' },
  'Spider-Man Animation': { en: 'Spider-Man Animation', fa: 'انیمیشن مرد عنکبوتی' },
  'Marvel Animation': { en: 'Marvel Animation', fa: 'انیمیشن مارول' },
  'Spider-Verse': { en: 'Spider-Verse', fa: 'اسپایدرورس' },
  "Sony's Spider-Man Universe": { en: "Sony's Spider-Man Universe", fa: 'دنیای مرد عنکبوتی سونی' },
  'Marvel Cinematic Universe': { en: 'Marvel Cinematic Universe', fa: 'دنیای سینمایی مارول' },
  'Marvel Television': { en: 'Marvel Television', fa: 'تلویزیون مارول' },
  'Fox X-Men': { en: 'Fox X-Men', fa: 'مردان ایکس فاکس' },
};

const CHRONO_SPECIAL = {
  'TVA / Outside Time': 'TVA / خارج از زمان',
  '1960s · Earth-828': 'دهه ۱۹۶۰ · زمین ۸۲۸',
};
const SAGA_LABELS = {
  'The Infinity Saga': { en: 'The Infinity Saga', fa: 'حماسهٔ بی‌نهایت' },
  'The Multiverse Saga': { en: 'The Multiverse Saga', fa: 'حماسهٔ چندجهانی' },
};

let currentLang = 'en';

export function getLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'fa' || stored === 'en') return stored;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export function setLang(lang) {
  currentLang = lang === 'fa' ? 'fa' : 'en';
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'fa' ? 'rtl' : 'ltr';
  document.body.classList.toggle('lang-fa', currentLang === 'fa');
  try {
    localStorage.setItem(STORAGE_KEY, currentLang);
  } catch {
    /* storage unavailable */
  }
}

export function t(key, vars = {}) {
  const dict = STRINGS[currentLang] || STRINGS.en;
  let value = dict[key] ?? STRINGS.en[key] ?? key;
  for (const [name, replacement] of Object.entries(vars)) {
    value = value.replaceAll(`{${name}}`, String(replacement));
  }
  return value;
}

export const isRtl = () => currentLang === 'fa';

export function formatNumber(value, lang = currentLang) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(number);
}

export function formatYear(value, lang = currentLang) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US', { useGrouping: false }).format(number);
}

export function formatRating(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '—';
  return Number(value).toFixed(1);
}

export function formatRuntime(minutes, lang = currentLang) {
  if (!minutes) return '—';
  const value = Number(minutes);
  if (value < 60) return t('modal.minutes', { n: formatNumber(value, lang) });
  const hours = Math.floor(value / 60);
  const rest = value % 60;
  if (!rest) return lang === 'fa' ? `${formatNumber(hours, lang)} ساعت` : `${hours}h`;
  return t('modal.hoursMinutes', { h: formatNumber(hours, lang), m: formatNumber(rest, lang) });
}

export function phaseLabel(phase, lang = currentLang) {
  const number = formatNumber(phase, lang);
  return lang === 'fa' ? `فاز ${number}` : `Phase ${number}`;
}

export function universeLabel(value, lang = currentLang) {
  if (!value) return t('misc.noData');
  const entry = UNIVERSE_LABELS[value];
  return entry ? entry[lang] || entry.en : value;
}

export function categoryLabel(value, lang = currentLang) {
  if (!value) return t('misc.noData');
  const entry = CATEGORY_LABELS[value];
  return entry ? entry[lang] || entry.en : value;
}

export function genreLabel(value, lang = currentLang) {
  if (!value) return t('misc.noData');
  return lang === 'fa' ? GENRE_LABELS[value] || value : value;
}


export function franchiseLabel(value, lang = currentLang) {
  if (!value) return t('misc.noData');
  const entry = FRANCHISE_LABELS[value] || UNIVERSE_LABELS[value];
  return entry ? entry[lang] || entry.en : value;
}

export function chronoLabel(value, lang = currentLang) {
  if (!value) return t('misc.noData');
  if (lang !== 'fa') return value;
  if (CHRONO_SPECIAL[value]) return CHRONO_SPECIAL[value];
  const decade = value.match(/^(\d{4})s$/);
  if (decade) return `دهه ${formatNumber(decade[1], 'fa')}`;
  return value.replace(/\d+/g, (number) => formatNumber(number, 'fa'));
}
export function sagaLabel(value, lang = currentLang) {
  if (!value) return t('misc.noData');
  const entry = SAGA_LABELS[value];
  return entry ? entry[lang] || entry.en : value;
}

export function recordTypeLabel(record, lang = currentLang) {
  if (record.format === 'special') return t('type.special');
  if (record.animation) return t('type.animation');
  return record.type === 'tv' ? t('type.series') : t('type.movie');
}

export function recordTitle(record, lang = currentLang) {
  const titles = record.title || {};
  return [titles[lang], titles.en, titles.fa, titles.original]
    .find((value) => typeof value === 'string' && value.trim())?.trim()
    || (lang === 'fa' ? 'عنوان ثبت نشده' : 'Untitled');
}

export function recordOverview(record, lang = currentLang) {
  const overviews = record.overview || {};
  return [overviews[lang], overviews.en, overviews.fa]
    .find((value) => typeof value === 'string' && value.trim())?.trim()
    || (lang === 'fa' ? 'خلاصهٔ داستان هنوز در دسترس نیست.' : 'A synopsis is not available yet.');
}

export function applyStaticTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
  });
}

export { STRINGS, UNIVERSE_LABELS, GENRE_LABELS, FRANCHISE_LABELS };

