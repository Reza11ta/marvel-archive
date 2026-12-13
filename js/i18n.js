/* MARVEL ARCHIVE · bilingual dictionary and formatting helpers */

const STORAGE_KEY = 'marvel-archive-lang';

const STRINGS = {
  en: {
    'a11y.skip': 'Skip to library',
    'a11y.menu': 'Menu',
    'nav.library': 'Library',
    'nav.phases': 'Phases',
    'nav.universes': 'Universes',
    'nav.animation': 'Animation',
    'intro.eyebrow': 'The cinematic universe, indexed',
    'intro.lede': 'A curated library of films, series and animation — from the Infinity Saga to the multiverse, across every Marvel universe worth knowing.',
    'intro.explore': 'Explore the archive',
    'intro.random': 'Surprise me',
    'intro.footnote': 'Movies · Series · Animation · Verified timelines · EN / FA',
    'stats.title': 'Archive index',
    'stats.live': 'local data',
    'stats.titles': 'Titles',
    'stats.movies': 'Films',
    'stats.shows': 'Series',
    'stats.animation': 'Animation',
    'stats.mcuKicker': 'Marvel Cinematic Universe',
    'stats.mcuEntries': 'entries mapped',
    'library.kicker': 'The collection',
    'library.title': 'Every story. One archive.',
    'library.subtitle': 'Search, filter and sort the full library. Open any title for cast, timeline and production details.',
    'library.searchLabel': 'Search titles',
    'library.searchPlaceholder': 'Search by title, cast or universe…',
    'library.clearSearch': 'Clear search',
    'library.all': 'All',
    'library.movies': 'Films',
    'library.series': 'Series',
    'library.animation': 'Animation',
    'library.universe': 'Universe',
    'library.phase': 'MCU phase',
    'library.year': 'Release year',
    'library.genre': 'Genre',
    'library.sort': 'Sort by',
    'library.reset': 'Reset',
    'library.results': '{count} titles',
    'library.resultsOne': '1 title',
    'library.showing': 'Showing {visible} of {total}',
    'library.emptyTitle': 'Nothing in this corner of the multiverse',
    'library.emptyText': 'Try a different search or clear a filter to bring the archive back.',
    'library.resetFilters': 'Reset filters',
    'library.errorTitle': 'The archive could not be opened',
    'library.errorText': 'The local JSON files are missing or blocked. Run the project through a local web server and try again.',
    'library.retry': 'Retry',
    'library.chipSearch': 'Search: “{value}”',
    'library.chipType': 'Type: {value}',
    'library.chipUniverse': 'Universe: {value}',
    'library.chipPhase': 'Phase {value}',
    'library.chipYear': 'Year: {value}',
    'library.chipGenre': 'Genre: {value}',
    'phases.kicker': 'The Infinity Saga → the Multiverse Saga',
    'phases.title': 'Six phases. One throughline.',
    'phases.subtitle': 'Only MCU productions receive phases. Pick a phase to filter the library.',
    'phases.cardName': 'Phase {n}',
    'phases.infinity': 'The Infinity Saga',
    'phases.multiverse': 'The Multiverse Saga',
    'phases.titles': '{count} titles',
    'phases.titleOne': '1 title',
    'phases.explore': 'Explore phase',
    'universes.kicker': 'Beyond one timeline',
    'universes.title': 'Separate worlds, separate rules.',
    'universes.subtitle': 'The MCU is only one universe. Explore Fox’s X-Men, Sony’s Spider-Man worlds, the Spider-Verse and more.',
    'universes.entries': '{count} titles',
    'universes.explore': 'Explore universe',
    'animation.kicker': 'The animated wing',
    'animation.title': 'Ink, motion, multiverse.',
    'animation.subtitle': 'Animated films and series, from Saturday-morning classics to Spider-Verse and X-Men ’97.',
    'modal.cast': 'Main cast',
    'modal.close': 'Close details',
    'modal.tmdb': 'View on TMDB',
    'modal.original': 'Original title',
    'modal.director': 'Directed by',
    'modal.creator': 'Created by',
    'modal.runtime': 'Runtime',
    'modal.episodes': 'Episodes',
    'modal.seasons': 'Seasons',
    'modal.episodeRuntime': 'Episode length',
    'modal.release': 'Released',
    'modal.universe': 'Universe',
    'modal.phase': 'MCU phase',
    'modal.timeline': 'Timeline',
    'modal.franchise': 'Franchise',
    'modal.rating': 'TMDB rating',
    'modal.imdb': 'IMDb',
    'modal.minutes': '{n} min',
    'modal.hoursMinutes': '{h}h {m}m',
    'modal.seasonCount': '{n} seasons',
    'modal.seasonOne': '1 season',
    'modal.episodeCount': '{n} episodes',
    'modal.noOverview': 'No synopsis is available for this title yet.',
    'modal.featured': 'Featured',
    'footer.note': 'An independent, personal archive. Not affiliated with Marvel Studios or The Walt Disney Company.',
    'footer.tmdb': 'This product uses the TMDB API but is not endorsed or certified by TMDB.',
    'footer.built': 'Built with HTML, CSS & vanilla JavaScript',
    'sort.release': 'Release order',
    'sort.chrono': 'Chronological',
    'sort.newest': 'Newest first',
    'sort.oldest': 'Oldest first',
    'sort.rating': 'Highest rated',
    'type.movie': 'Film',
    'type.series': 'Series',
    'type.animation': 'Animation',
    'type.special': 'Special',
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
  },
  fa: {
    'a11y.skip': 'پرش به کتابخانه',
    'a11y.menu': 'منو',
    'nav.library': 'کتابخانه',
    'nav.phases': 'فازها',
    'nav.universes': 'دنیاها',
    'nav.animation': 'انیمیشن',
    'intro.eyebrow': 'جهان سینمایی، فهرست‌شده',
    'intro.lede': 'کتابخانه‌ای گزیده از فیلم‌ها، سریال‌ها و انیمیشن‌های مارول؛ از ساگای بی‌نهایت تا مولتی‌ورس، در همه دنیاهایی که ارزش شناختن دارند.',
    'intro.explore': 'ورود به آرشیو',
    'intro.random': 'شانسی انتخاب کن',
    'intro.footnote': 'فیلم · سریال · انیمیشن · خط زمانی معتبر · فارسی / انگلیسی',
    'stats.title': 'فهرست آرشیو',
    'stats.live': 'داده محلی',
    'stats.titles': 'عنوان',
    'stats.movies': 'فیلم',
    'stats.shows': 'سریال',
    'stats.animation': 'انیمیشن',
    'stats.mcuKicker': 'دنیای سینمایی مارول',
    'stats.mcuEntries': 'عنوان ثبت‌شده',
    'library.kicker': 'مجموعه',
    'library.title': 'هر داستان. یک آرشیو.',
    'library.subtitle': 'جست‌وجو، فیلتر و مرتب‌سازی کل کتابخانه. هر عنوان را باز کنید تا بازیگران، خط زمانی و جزئیات تولید را ببینید.',
    'library.searchLabel': 'جست‌وجوی عنوان‌ها',
    'library.searchPlaceholder': 'جست‌وجو بر اساس عنوان، بازیگر یا دنیا…',
    'library.clearSearch': 'پاک کردن جست‌وجو',
    'library.all': 'همه',
    'library.movies': 'فیلم‌ها',
    'library.series': 'سریال‌ها',
    'library.animation': 'انیمیشن',
    'library.universe': 'دنیا',
    'library.phase': 'فاز MCU',
    'library.year': 'سال انتشار',
    'library.genre': 'ژانر',
    'library.sort': 'ترتیب',
    'library.reset': 'بازنشانی',
    'library.results': '{count} عنوان',
    'library.resultsOne': '۱ عنوان',
    'library.showing': 'نمایش {visible} از {total}',
    'library.emptyTitle': 'در این گوشه از مولتی‌ورس چیزی نیست',
    'library.emptyText': 'جست‌وجوی دیگری امتحان کنید یا فیلتری را بردارید تا آرشیو برگردد.',
    'library.resetFilters': 'پاک کردن فیلترها',
    'library.errorTitle': 'آرشیو باز نشد',
    'library.errorText': 'فایل‌های JSON محلی پیدا نشدند یا مسدود شده‌اند. پروژه را با یک سرور محلی اجرا کنید و دوباره تلاش کنید.',
    'library.retry': 'تلاش دوباره',
    'library.chipSearch': 'جست‌وجو: «{value}»',
    'library.chipType': 'نوع: {value}',
    'library.chipUniverse': 'دنیا: {value}',
    'library.chipPhase': 'فاز {value}',
    'library.chipYear': 'سال: {value}',
    'library.chipGenre': 'ژانر: {value}',
    'phases.kicker': 'ساگای بی‌نهایت ← ساگای مولتی‌ورس',
    'phases.title': 'شش فاز. یک خط داستانی.',
    'phases.subtitle': 'فقط تولیدات MCU فاز می‌گیرند. یک فاز را انتخاب کنید تا کتابخانه فیلتر شود.',
    'phases.cardName': 'فاز {n}',
    'phases.infinity': 'ساگای بی‌نهایت',
    'phases.multiverse': 'ساگای مولتی‌ورس',
    'phases.titles': '{count} عنوان',
    'phases.titleOne': '۱ عنوان',
    'phases.explore': 'دیدن فاز',
    'universes.kicker': 'فراتر از یک خط زمانی',
    'universes.title': 'دنیاهای جدا، قواعد جدا.',
    'universes.subtitle': 'دنیای سینمایی مارول تنها یک دنیاست. مردان ایکس فاکس، دنیای مرد عنکبوتی سونی، اسپایدرورس و بیشتر را کاوش کنید.',
    'universes.entries': '{count} عنوان',
    'universes.explore': 'دیدن دنیا',
    'animation.kicker': 'بخش انیمیشن',
    'animation.title': 'جوهر، حرکت، مولتی‌ورس.',
    'animation.subtitle': 'فیلم‌ها و سریال‌های انیمیشن، از کلاسیک‌های شنبه‌صبح تا اسپایدرورس و مردان ایکس ۹۷.',
    'modal.cast': 'بازیگران اصلی',
    'modal.close': 'بستن جزئیات',
    'modal.tmdb': 'مشاهده در TMDB',
    'modal.original': 'عنوان اصلی',
    'modal.director': 'کارگردان',
    'modal.creator': 'خالق',
    'modal.runtime': 'مدت',
    'modal.episodes': 'قسمت‌ها',
    'modal.seasons': 'فصل‌ها',
    'modal.episodeRuntime': 'مدت هر قسمت',
    'modal.release': 'انتشار',
    'modal.universe': 'دنیا',
    'modal.phase': 'فاز MCU',
    'modal.timeline': 'خط زمانی',
    'modal.franchise': 'فرنچایز',
    'modal.rating': 'امتیاز TMDB',
    'modal.imdb': 'IMDb',
    'modal.minutes': '{n} دقیقه',
    'modal.hoursMinutes': '{h} ساعت و {m} دقیقه',
    'modal.seasonCount': '{n} فصل',
    'modal.seasonOne': '۱ فصل',
    'modal.episodeCount': '{n} قسمت',
    'modal.noOverview': 'هنوز خلاصه‌ای برای این عنوان ثبت نشده است.',
    'modal.featured': 'ویژه',
    'footer.note': 'آرشیوی مستقل و شخصی. وابسته به مارول استودیوز یا شرکت والت دیزنی نیست.',
    'footer.tmdb': 'این محصول از API تی‌ام‌دی‌بی استفاده می‌کند اما توسط TMDB تأیید یا گواهی نشده است.',
    'footer.built': 'ساخته‌شده با HTML، CSS و جاوااسکریپت خالص',
    'sort.release': 'ترتیب انتشار',
    'sort.chrono': 'خط زمانی',
    'sort.newest': 'جدیدترین',
    'sort.oldest': 'قدیمی‌ترین',
    'sort.rating': 'بالاترین امتیاز',
    'type.movie': 'فیلم',
    'type.series': 'سریال',
    'type.animation': 'انیمیشن',
    'type.special': 'ویژه',
    'filter.allUniverses': 'همه دنیاها',
    'filter.allPhases': 'همه فازها',
    'filter.allYears': 'همه سال‌ها',
    'filter.allGenres': 'همه ژانرها',
    'filter.allTypes': 'همه انواع',
    'misc.viewDetails': 'مشاهده جزئیات',
    'misc.rating': 'TMDB',
    'misc.loading': 'در حال بارگذاری آرشیو…',
    'misc.retryFailed': 'آرشیو بارگذاری نشد. فایل‌های داده محلی را بررسی کنید.',
    'misc.noData': '—',
    'misc.featured': 'ویژه',
    'misc.randomFail': 'آرشیو هنوز در حال بارگذاری است.',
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
  'The Infinity Saga': { en: 'The Infinity Saga', fa: 'ساگای بی‌نهایت' },
  'The Multiverse Saga': { en: 'The Multiverse Saga', fa: 'ساگای مولتی‌ورس' },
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

