/* MARVEL ARCHIVE · multilingual dictionary and formatting helpers */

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
    'misc.backToTop': 'Back to top',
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
    'misc.backToTop': 'بازگشت به بالا',
    'library.type': 'نوع اثر',
    'library.removeFilter': 'حذف {value}',
  },
  de: {
    'a11y.skip': 'Zum Archiv springen',
    'intro.random': 'Zufälliger Titel',
    'library.kicker': 'Die Sammlung',
    'library.title': 'Jede Geschichte. Ein Archiv.',
    'library.subtitle': 'Filme, Serien und Animationen. Durchsuche das Archiv oder öffne einen Titel für Details.',
    'library.searchLabel': 'Titel suchen',
    'library.searchPlaceholder': 'Titel, Besetzung oder Universum suchen…',
    'library.clearSearch': 'Suche löschen',
    'library.all': 'Alle',
    'library.movies': 'Filme',
    'library.series': 'Serien',
    'library.animation': 'Animation',
    'library.universe': 'Universum',
    'library.phase': 'MCU-Phase',
    'library.year': 'Erscheinungsjahr',
    'library.genre': 'Genre',
    'library.sort': 'Sortieren',
    'library.reset': 'Alles löschen',
    'library.results': '{count} Titel',
    'library.resultsOne': '1 Titel',
    'library.showing': '{visible} von {total} angezeigt',
    'library.emptyTitle': 'Keine passenden Titel',
    'library.emptyText': 'Versuche eine andere Suche oder setze die Filter zurück.',
    'library.resetFilters': 'Filter zurücksetzen',
    'library.errorTitle': 'Archiv konnte nicht geladen werden',
    'library.errorText': 'Die lokalen JSON-Dateien fehlen oder sind blockiert. Starte das Projekt über einen lokalen Webserver und versuche es erneut.',
    'library.retry': 'Erneut versuchen',
    'library.chipSearch': 'Suche: „{value}“',
    'library.chipType': 'Typ: {value}',
    'library.chipUniverse': 'Universum: {value}',
    'library.chipPhase': 'Phase {value}',
    'library.chipYear': 'Jahr: {value}',
    'library.chipGenre': 'Genre: {value}',
    'phases.kicker': 'Marvel Cinematic Universe',
    'phases.title': 'MCU-Phasen',
    'phases.cardName': 'Phase {n}',
    'phases.infinity': 'Die Infinity-Saga',
    'phases.multiverse': 'Die Multiversum-Saga',
    'phases.titles': '{count} Titel',
    'phases.titleOne': '1 Titel',
    'phases.explore': 'Phase ansehen',
    'universes.kicker': 'Marvel-Welten',
    'universes.title': 'Universen',
    'universes.subtitle': 'Wähle ein Universum, um das Archiv zu filtern.',
    'universes.entries': '{count} Titel',
    'universes.explore': 'Universum entdecken',
    'modal.cast': 'Hauptbesetzung',
    'modal.close': 'Details schließen',
    'modal.original': 'Originaltitel',
    'modal.director': 'Regie',
    'modal.creator': 'Idee',
    'modal.runtime': 'Laufzeit',
    'modal.episodes': 'Folgen',
    'modal.seasons': 'Staffeln',
    'modal.episodeRuntime': 'Folgenlänge',
    'modal.release': 'Erschienen',
    'modal.universe': 'Universum',
    'modal.phase': 'MCU-Phase',
    'modal.timeline': 'Zeitleiste',
    'modal.franchise': 'Reihe',
    'modal.rating': 'TMDB-Wertung',
    'modal.imdb': 'IMDb',
    'modal.minutes': '{n} Min.',
    'modal.hoursMinutes': '{h} Std. {m} Min.',
    'modal.seasonCount': '{n} Staffeln',
    'modal.seasonOne': '1 Staffel',
    'modal.episodeCount': '{n} Folgen',
    'modal.noOverview': 'Für diesen Titel ist noch keine Inhaltsangabe verfügbar.',
    'modal.featured': 'Empfohlen',
    'sort.release': 'Erscheinungsreihenfolge',
    'sort.chrono': 'Erzählchronologie',
    'sort.newest': 'Neueste zuerst',
    'sort.oldest': 'Älteste zuerst',
    'sort.rating': 'Beste Bewertung',
    'type.movie': 'Film',
    'type.series': 'Serie',
    'type.animation': 'Animation',
    'type.special': 'Special',
    'filter.allUniverses': 'Alle Universen',
    'filter.allPhases': 'Alle Phasen',
    'filter.allYears': 'Alle Jahre',
    'filter.allGenres': 'Alle Genres',
    'filter.allTypes': 'Alle Typen',
    'misc.viewDetails': 'Details ansehen',
    'misc.rating': 'TMDB',
    'misc.loading': 'Archiv wird geladen…',
    'misc.retryFailed': 'Das Archiv konnte nicht geladen werden. Prüfe die lokalen Datendateien.',
    'misc.noData': '—',
    'misc.featured': 'Empfohlen',
    'misc.randomFail': 'Das Archiv lädt noch.',
    'misc.backToTop': 'Nach oben',
    'library.type': 'Produktionstyp',
    'library.removeFilter': '{value} entfernen',
  },
};

const UNIVERSE_LABELS = {
  'MCU': { en: 'Marvel Cinematic Universe', fa: 'دنیای سینمایی مارول', de: 'Marvel Cinematic Universe' },
  'Marvel Television': { en: 'Marvel Television', fa: 'تلویزیون مارول', de: 'Marvel Television' },
  'X-Men Universe': { en: 'X-Men Universe', fa: 'دنیای مردان ایکس', de: 'X-Men-Universum' },
  "Sony's Spider-Man Universe": { en: "Sony's Spider-Man Universe", fa: 'دنیای مرد عنکبوتی سونی', de: 'Sonys Spider-Man-Universum' },
  'Spider-Verse': { en: 'Spider-Verse', fa: 'اسپایدرورس', de: 'Spider-Verse' },
  'Raimi Spider-Man Trilogy': { en: 'Raimi Spider-Man Trilogy', fa: 'سه‌گانه سم ریمی', de: 'Raimi-Spider-Man-Trilogie' },
  'The Amazing Spider-Man': { en: 'The Amazing Spider-Man', fa: 'مرد عنکبوتی شگفت‌انگیز', de: 'The Amazing Spider-Man' },
  'Fantastic Four': { en: 'Fantastic Four', fa: 'چهار شگفت‌انگیز', de: 'Fantastic Four' },
  'Blade': { en: 'Blade', fa: 'بلید', de: 'Blade' },
  'Marvel Knights': { en: 'Marvel Knights', fa: 'شوالیه‌های مارول', de: 'Marvel Knights' },
  'Ghost Rider': { en: 'Ghost Rider', fa: 'گوست رایدر', de: 'Ghost Rider' },
  'Other Marvel Adaptations': { en: 'Other Marvel Adaptations', fa: 'اقتباس‌های دیگر مارول', de: 'Weitere Marvel-Adaptionen' },
  'Marvel Animation': { en: 'Marvel Animation', fa: 'انیمیشن مارول', de: 'Marvel Animation' },
};

const CATEGORY_LABELS = {
  'MCU': { en: 'MCU', fa: 'MCU', de: 'MCU' },
  'X-Men Universe': { en: 'X-Men Universe', fa: 'دنیای مردان ایکس', de: 'X-Men-Universum' },
  'Sony Spider-Man Universe': { en: 'Sony Spider-Man', fa: 'مرد عنکبوتی سونی', de: 'Sonys Spider-Man' },
  'Spider-Verse': { en: 'Spider-Verse', fa: 'اسپایدرورس', de: 'Spider-Verse' },
  'Other Marvel Adaptations': { en: 'Other Marvel', fa: 'اقتباس‌های دیگر مارول', de: 'Weitere Marvel' },
  'Marvel Animation': { en: 'Marvel Animation', fa: 'انیمیشن مارول', de: 'Marvel Animation' },
};

const GENRE_LABELS_DE = {
  Action: 'Action',
  Adventure: 'Abenteuer',
  'Science Fiction': 'Science-Fiction',
  Fantasy: 'Fantasy',
  Drama: 'Drama',
  Thriller: 'Thriller',
  Animation: 'Animation',
  Comedy: 'Komödie',
  Crime: 'Krimi',
  Mystery: 'Mystery',
  Horror: 'Horror',
  Family: 'Familie',
  Romance: 'Romantik',
  War: 'Krieg',
  History: 'Historie',
  'TV Movie': 'Fernsehfilm',
  Western: 'Western',
  Music: 'Musik',
  'Action & Adventure': 'Action & Abenteuer',
  'Sci-Fi & Fantasy': 'Sci-Fi & Fantasy',
  Kids: 'Kinder',
  Documentary: 'Dokumentation',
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
  Kids: 'کودکان',
  Documentary: 'مستند',
};


const FRANCHISE_LABELS = {
  'Raimi Trilogy': { en: 'Raimi Trilogy', fa: 'سه‌گانه ریمی', de: 'Raimi-Trilogie' },
  'Amazing Spider-Man': { en: 'Amazing Spider-Man', fa: 'مرد عنکبوتی شگفت‌انگیز', de: 'The Amazing Spider-Man' },
  'Fantastic Four': { en: 'Fantastic Four', fa: 'چهار شگفت‌انگیز', de: 'Fantastic Four' },
  'Blade': { en: 'Blade', fa: 'بلید', de: 'Blade' },
  'Marvel Knights': { en: 'Marvel Knights', fa: 'شوالیه‌های مارول', de: 'Marvel Knights' },
  'Ghost Rider': { en: 'Ghost Rider', fa: 'گوست رایدر', de: 'Ghost Rider' },
  'X-Men Television': { en: 'X-Men Television', fa: 'تلویزیون مردان ایکس', de: 'X-Men (TV)' },
  'X-Men Animation': { en: 'X-Men Animation', fa: 'انیمیشن مردان ایکس', de: 'X-Men (Animation)' },
  'Spider-Man Animation': { en: 'Spider-Man Animation', fa: 'انیمیشن مرد عنکبوتی', de: 'Spider-Man (Animation)' },
  'Marvel Animation': { en: 'Marvel Animation', fa: 'انیمیشن مارول', de: 'Marvel Animation' },
  'Spider-Verse': { en: 'Spider-Verse', fa: 'اسپایدرورس', de: 'Spider-Verse' },
  "Sony's Spider-Man Universe": { en: "Sony's Spider-Man Universe", fa: 'دنیای مرد عنکبوتی سونی', de: 'Sonys Spider-Man-Universum' },
  'Marvel Cinematic Universe': { en: 'Marvel Cinematic Universe', fa: 'دنیای سینمایی مارول', de: 'Marvel Cinematic Universe' },
  'Marvel Television': { en: 'Marvel Television', fa: 'تلویزیون مارول', de: 'Marvel Television' },
  'Fox X-Men': { en: 'Fox X-Men', fa: 'مردان ایکس فاکس', de: 'Fox X-Men' },
};

const CHRONO_SPECIAL = {
  'TVA / Outside Time': { fa: 'TVA / خارج از زمان', de: 'TVA / Außerhalb der Zeit' },
  '1960s · Earth-828': { fa: 'دهه ۱۹۶۰ · زمین ۸۲۸', de: '1960er · Erde-828' },
};
const SAGA_LABELS = {
  'The Infinity Saga': { en: 'The Infinity Saga', fa: 'حماسهٔ بی‌نهایت', de: 'Die Infinity-Saga' },
  'The Multiverse Saga': { en: 'The Multiverse Saga', fa: 'حماسهٔ چندجهانی', de: 'Die Multiversum-Saga' },
};

let currentLang = 'en';

export function getLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'fa' || stored === 'de') return stored;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export function setLang(lang) {
  currentLang = lang === 'fa' ? 'fa' : lang === 'de' ? 'de' : 'en';
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'fa' ? 'rtl' : 'ltr';
  document.body.classList.toggle('lang-fa', currentLang === 'fa');
  document.body.classList.toggle('lang-de', currentLang === 'de');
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
  const locale = lang === 'fa' ? 'fa-IR' : lang === 'de' ? 'de-DE' : 'en-US';
  return new Intl.NumberFormat(locale).format(number);
}

export function formatYear(value, lang = currentLang) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  const locale = lang === 'fa' ? 'fa-IR' : lang === 'de' ? 'de-DE' : 'en-US';
  return new Intl.NumberFormat(locale, { useGrouping: false }).format(number);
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
  if (!rest) {
    if (lang === 'fa') return `${formatNumber(hours, lang)} ساعت`;
    if (lang === 'de') return `${formatNumber(hours, lang)} Std.`;
    return `${hours}h`;
  }
  return t('modal.hoursMinutes', { h: formatNumber(hours, lang), m: formatNumber(rest, lang) });
}

export function phaseLabel(phase, lang = currentLang) {
  const number = formatNumber(phase, 'en');
  if (lang === 'fa') return `فاز ${number}`;
  return `Phase ${number}`;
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
  if (lang === 'fa') return GENRE_LABELS[value] || value;
  if (lang === 'de') return GENRE_LABELS_DE[value] || value;
  return value;
}


export function franchiseLabel(value, lang = currentLang) {
  if (!value) return t('misc.noData');
  const entry = FRANCHISE_LABELS[value] || UNIVERSE_LABELS[value];
  return entry ? entry[lang] || entry.en : value;
}

export function chronoLabel(value, lang = currentLang) {
  if (!value) return t('misc.noData');
  if (lang === 'fa') {
    if (CHRONO_SPECIAL[value]) return CHRONO_SPECIAL[value].fa;
    const decade = value.match(/^(\d{4})s$/);
    if (decade) return `دهه ${formatNumber(decade[1], 'fa')}`;
    return value.replace(/\d+/g, (number) => formatNumber(number, 'fa'));
  }
  if (lang === 'de') {
    if (CHRONO_SPECIAL[value]) return CHRONO_SPECIAL[value].de || value;
    const decade = value.match(/^(\d{4})s$/);
    if (decade) return `${decade[1]}er`;
  }
  return value;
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
  return [titles[lang], titles.en, titles.de, titles.fa, titles.original]
    .find((value) => typeof value === 'string' && value.trim())?.trim()
    || (lang === 'fa' ? 'عنوان ثبت نشده' : lang === 'de' ? 'Ohne Titel' : 'Untitled');
}

export function recordOverview(record, lang = currentLang) {
  const overviews = record.overview || {};
  return [overviews[lang], overviews.en, overviews.de, overviews.fa]
    .find((value) => typeof value === 'string' && value.trim())?.trim()
    || (lang === 'fa' ? 'خلاصهٔ داستان هنوز در دسترس نیست.' : lang === 'de' ? 'Noch keine Inhaltsangabe verfügbar.' : 'A synopsis is not available yet.');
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

