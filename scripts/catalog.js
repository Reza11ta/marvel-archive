'use strict';

/**
 * Curated Marvel catalog.
 * One entry per title. The collector searches TMDB by title + year and enriches
 * each record with real metadata, artwork and ratings. No credentials here.
 */

const movie = (key, title, year, category, universe, extra = {}) => ({
  key, title, year, type: 'movie', category, universe, ...extra,
});
const tv = (key, title, year, category, universe, extra = {}) => ({
  key, title, year, type: 'tv', category, universe, ...extra,
});

const mcu = (phase) => ({
  mcu: true,
  phase,
  saga: phase <= 3 ? 'The Infinity Saga' : 'The Multiverse Saga',
  franchise: 'Marvel Cinematic Universe',
});

const mcuMovie = (key, title, year, phase, chronoOrder, chronoGroup, extra = {}) =>
  movie(key, title, year, 'MCU', 'MCU', { ...mcu(phase), chronoOrder, chronoGroup, ...extra });
const mcuShow = (key, title, year, phase, chronoOrder, chronoGroup, extra = {}) =>
  tv(key, title, year, 'MCU', 'MCU', { ...mcu(phase), chronoOrder, chronoGroup, ...extra });
const legacyShow = (key, title, year, chronoOrder, chronoGroup, extra = {}) =>
  tv(key, title, year, 'MCU', 'Marvel Television', {
    mcu: true, phase: null, saga: null, franchise: 'Marvel Television',
    chronoOrder, chronoGroup, ...extra,
  });

const xmen = (key, title, year, extra = {}) =>
  movie(key, title, year, 'X-Men Universe', 'X-Men Universe', { franchise: 'Fox X-Men', ...extra });
const ssu = (key, title, year, extra = {}) =>
  movie(key, title, year, 'Sony Spider-Man Universe', "Sony's Spider-Man Universe", { franchise: "Sony's Spider-Man Universe", ...extra });
const spiderVerse = (key, title, year, extra = {}) =>
  movie(key, title, year, 'Spider-Verse', 'Spider-Verse', { animation: true, franchise: 'Spider-Verse', ...extra });
const other = (key, title, year, universe, franchise, extra = {}) =>
  movie(key, title, year, 'Other Marvel Adaptations', universe, { franchise, ...extra });

const animatedMovie = (key, title, year, extra = {}) =>
  movie(key, title, year, 'Marvel Animation', 'Marvel Animation', { animation: true, franchise: 'Marvel Animation', ...extra });
const animatedShow = (key, title, year, extra = {}) =>
  tv(key, title, year, 'Marvel Animation', 'Marvel Animation', { animation: true, franchise: 'Marvel Animation', ...extra });

const catalog = [
  /* ---------------- MCU · The Infinity Saga ---------------- */
  ...([
    ['iron-man-2008', 'Iron Man', 2008, 300, '2008–2012'],
    ['incredible-hulk-2008', 'The Incredible Hulk', 2008, 301, '2008–2012'],
    ['iron-man-2-2010', 'Iron Man 2', 2010, 302, '2008–2012'],
    ['thor-2011', 'Thor', 2011, 303, '2008–2012'],
    ['captain-america-first-avenger-2011', 'Captain America: The First Avenger', 2011, 100, '1943–1945'],
    ['avengers-2012', 'The Avengers', 2012, 310, '2012'],
  ]).map(([key, title, year, o, g]) => mcuMovie(key, title, year, 1, o, g)),

  ...([
    ['iron-man-3-2013', 'Iron Man 3', 2013, 400, '2012–2013'],
    ['thor-dark-world-2013', 'Thor: The Dark World', 2013, 401, '2013'],
    ['captain-america-winter-soldier-2014', 'Captain America: The Winter Soldier', 2014, 410, '2014'],
    ['guardians-galaxy-2014', 'Guardians of the Galaxy', 2014, 420, '2014'],
    ['avengers-age-of-ultron-2015', 'Avengers: Age of Ultron', 2015, 510, '2015'],
    ['ant-man-2015', 'Ant-Man', 2015, 520, '2015'],
  ]).map(([key, title, year, o, g]) => mcuMovie(key, title, year, 2, o, g)),

  ...([
    ['captain-america-civil-war-2016', 'Captain America: Civil War', 2016, 600, '2016'],
    ['doctor-strange-2016', 'Doctor Strange', 2016, 620, '2016–2017'],
    ['guardians-galaxy-vol-2-2017', 'Guardians of the Galaxy Vol. 2', 2017, 430, '2014'],
    ['spider-man-homecoming-2017', 'Spider-Man: Homecoming', 2017, 610, '2016'],
    ['thor-ragnarok-2017', 'Thor: Ragnarok', 2017, 700, '2017'],
    ['black-panther-2018', 'Black Panther', 2018, 605, '2016'],
    ['avengers-infinity-war-2018', 'Avengers: Infinity War', 2018, 710, '2018', { featured: true }],
    ['ant-man-and-the-wasp-2018', 'Ant-Man and the Wasp', 2018, 705, '2018'],
    ['captain-marvel-2019', 'Captain Marvel', 2019, 200, '1995'],
    ['avengers-endgame-2019', 'Avengers: Endgame', 2019, 720, '2018–2023', { featured: true }],
    ['spider-man-far-from-home-2019', 'Spider-Man: Far From Home', 2019, 810, '2024'],
  ]).map(([key, title, year, o, g, extra]) => mcuMovie(key, title, year, 3, o, g, extra)),

  /* ---------------- MCU · The Multiverse Saga ---------------- */
  mcuShow('wandavision-2021', 'WandaVision', 2021, 4, 800, '2023', { featured: true }),
  mcuShow('falcon-winter-soldier-2021', 'The Falcon and the Winter Soldier', 2021, 4, 805, '2024'),
  mcuShow('loki-2021', 'Loki', 2021, 4, 790, 'TVA / Outside Time'),
  mcuMovie('black-widow-2021', 'Black Widow', 2021, 4, 601, '2016'),
  mcuMovie('shang-chi-2021', 'Shang-Chi and the Legend of the Ten Rings', 2021, 4, 820, '2024'),
  mcuMovie('eternals-2021', 'Eternals', 2021, 4, 830, '2024'),
  mcuMovie('spider-man-no-way-home-2021', 'Spider-Man: No Way Home', 2021, 4, 850, '2024', { featured: true }),
  mcuShow('hawkeye-2021', 'Hawkeye', 2021, 4, 840, '2024'),
  mcuShow('moon-knight-2022', 'Moon Knight', 2022, 4, 900, '2025'),
  mcuShow('ms-marvel-2022', 'Ms. Marvel', 2022, 4, 905, '2025'),
  mcuMovie('doctor-strange-multiverse-2022', 'Doctor Strange in the Multiverse of Madness', 2022, 4, 855, '2024–2025'),
  mcuMovie('thor-love-thunder-2022', 'Thor: Love and Thunder', 2022, 4, 910, '2025'),
  mcuShow('she-hulk-2022', 'She-Hulk: Attorney at Law', 2022, 4, 920, '2025'),
  mcuMovie('black-panther-wakanda-forever-2022', 'Black Panther: Wakanda Forever', 2022, 4, 915, '2025'),
  mcuMovie('werewolf-by-night-2022', 'Werewolf by Night', 2022, 4, 912, '2025', { format: 'special' }),
  mcuMovie('gotg-holiday-special-2022', 'The Guardians of the Galaxy Holiday Special', 2022, 4, 913, '2025', { format: 'special' }),

  mcuMovie('ant-man-quantumania-2023', 'Ant-Man and the Wasp: Quantumania', 2023, 5, 1000, '2026'),
  mcuShow('secret-invasion-2023', 'Secret Invasion', 2023, 5, 1010, '2026'),
  mcuMovie('guardians-galaxy-vol-3-2023', 'Guardians of the Galaxy Vol. 3', 2023, 5, 1030, '2026'),
  mcuMovie('the-marvels-2023', 'The Marvels', 2023, 5, 1040, '2026'),
  mcuShow('echo-2024', 'Echo', 2024, 5, 1050, '2026'),
  mcuShow('agatha-all-along-2024', 'Agatha All Along', 2024, 5, 1055, '2026'),
  mcuMovie('deadpool-wolverine-2024', 'Deadpool & Wolverine', 2024, 5, 1060, '2024 / 2026', { featured: true }),
  mcuMovie('captain-america-brave-new-world-2025', 'Captain America: Brave New World', 2025, 5, 1070, '2027'),
  mcuMovie('thunderbolts-2025', 'Thunderbolts*', 2025, 5, 1080, '2027'),
  mcuShow('daredevil-born-again-2025', 'Daredevil: Born Again', 2025, 5, 1090, '2027'),
  mcuShow('ironheart-2025', 'Ironheart', 2025, 5, 1095, '2027'),

  mcuMovie('fantastic-four-first-steps-2025', 'The Fantastic Four: First Steps', 2025, 6, 1100, '1960s · Earth-828', { featured: true, tmdbId: 617126, displayTitle: 'The Fantastic Four: First Steps' }),

  /* ---------------- MCU · Marvel Television (legacy) ---------------- */
  legacyShow('agents-of-shield-2013', "Marvel's Agents of S.H.I.E.L.D.", 2013, 450, '2013–2020'),
  legacyShow('agent-carter-2015', 'Agent Carter', 2015, 110, '1946–1947'),
  legacyShow('inhumans-2017', 'Inhumans', 2017, 640, '2017'),
  legacyShow('runaways-2017', 'Runaways', 2017, 650, '2017–2018'),
  legacyShow('cloak-and-dagger-2018', 'Cloak & Dagger', 2018, 660, '2018'),
  legacyShow('daredevil-2015', 'Daredevil', 2015, 500, '2015–2018', { featured: true }),
  legacyShow('jessica-jones-2015', 'Jessica Jones', 2015, 502, '2015–2018'),
  legacyShow('luke-cage-2016', 'Luke Cage', 2016, 602, '2016–2018'),
  legacyShow('iron-fist-2017', 'Iron Fist', 2017, 604, '2016–2018'),
  legacyShow('the-defenders-2017', 'The Defenders', 2017, 606, '2016'),
  legacyShow('the-punisher-2017', 'The Punisher', 2017, 608, '2016–2018'),

  /* ---------------- MCU animation (no phases by design) ---------------- */
  animatedShow('what-if-2021', 'What If...?', 2021, { universe: 'MCU', mcu: true, franchise: 'Marvel Cinematic Universe' }),
  animatedShow('i-am-groot-2022', 'I Am Groot', 2022, { universe: 'MCU', mcu: true, franchise: 'Marvel Cinematic Universe' }),
  animatedShow('marvel-zombies-2025', 'Marvel Zombies', 2025, { universe: 'MCU', mcu: true, franchise: 'Marvel Cinematic Universe' }),
  animatedShow('friendly-neighborhood-spider-man-2025', 'Your Friendly Neighborhood Spider-Man', 2025, { universe: 'MCU', mcu: true, franchise: 'Marvel Cinematic Universe' }),

  /* ---------------- X-Men Universe ---------------- */
  xmen('x-men-2000', 'X-Men', 2000, { chronoOrder: 2100, chronoGroup: '2000s' }),
  xmen('x2-2003', 'X2', 2003, { chronoOrder: 2101, chronoGroup: '2000s' }),
  xmen('x-men-last-stand-2006', 'X-Men: The Last Stand', 2006, { chronoOrder: 2102, chronoGroup: '2000s' }),
  xmen('x-men-origins-wolverine-2009', 'X-Men Origins: Wolverine', 2009, { chronoOrder: 2000, chronoGroup: '1845–1979' }),
  xmen('x-men-first-class-2011', 'X-Men: First Class', 2011, { chronoOrder: 2001, chronoGroup: '1962' }),
  xmen('the-wolverine-2013', 'The Wolverine', 2013, { chronoOrder: 2103, chronoGroup: '2013' }),
  xmen('x-men-days-of-future-past-2014', 'X-Men: Days of Future Past', 2014, { chronoOrder: 2002, chronoGroup: '1973 / 2023' }),
  xmen('deadpool-2016', 'Deadpool', 2016, { chronoOrder: 2105, chronoGroup: '2016' }),
  xmen('x-men-apocalypse-2016', 'X-Men: Apocalypse', 2016, { chronoOrder: 2003, chronoGroup: '1983' }),
  xmen('logan-2017', 'Logan', 2017, { chronoOrder: 2108, chronoGroup: '2029', featured: true }),
  xmen('deadpool-2-2018', 'Deadpool 2', 2018, { chronoOrder: 2106, chronoGroup: '2018' }),
  xmen('dark-phoenix-2019', 'Dark Phoenix', 2019, { chronoOrder: 2004, chronoGroup: '1992' }),
  xmen('new-mutants-2020', 'The New Mutants', 2020, { chronoOrder: 2109, chronoGroup: '2020s' }),
  tv('legion-2017', 'Legion', 2017, 'X-Men Universe', 'X-Men Universe', { franchise: 'X-Men Television', chronoGroup: '2017' }),
  tv('the-gifted-2017', 'The Gifted', 2017, 'X-Men Universe', 'X-Men Universe', { franchise: 'X-Men Television', chronoGroup: '2017' }),

  /* ---------------- Fox / Raimi / Amazing / SSU / Spider-Verse ---------------- */
  other('spider-man-2002', 'Spider-Man', 2002, 'Raimi Spider-Man Trilogy', 'Raimi Trilogy', { chronoOrder: 3001, chronoGroup: '2002' }),
  other('spider-man-2-2004', 'Spider-Man 2', 2004, 'Raimi Spider-Man Trilogy', 'Raimi Trilogy', { chronoOrder: 3002, chronoGroup: '2004' }),
  other('spider-man-3-2007', 'Spider-Man 3', 2007, 'Raimi Spider-Man Trilogy', 'Raimi Trilogy', { chronoOrder: 3003, chronoGroup: '2007' }),
  other('amazing-spider-man-2012', 'The Amazing Spider-Man', 2012, 'The Amazing Spider-Man', 'Amazing Spider-Man', { chronoOrder: 3101, chronoGroup: '2012' }),
  other('amazing-spider-man-2-2014', 'The Amazing Spider-Man 2', 2014, 'The Amazing Spider-Man', 'Amazing Spider-Man', { chronoOrder: 3102, chronoGroup: '2014' }),

  ssu('venom-2018', 'Venom', 2018, { chronoOrder: 3201, chronoGroup: '2018' }),
  ssu('venom-let-there-be-carnage-2021', 'Venom: Let There Be Carnage', 2021, { chronoOrder: 3202, chronoGroup: '2021' }),
  ssu('morbius-2022', 'Morbius', 2022, { chronoOrder: 3203, chronoGroup: '2022' }),
  ssu('madame-web-2024', 'Madame Web', 2024, { chronoOrder: 3200, chronoGroup: '2003' }),
  ssu('kraven-the-hunter-2024', 'Kraven the Hunter', 2024, { chronoOrder: 3204, chronoGroup: '2024' }),
  ssu('venom-the-last-dance-2024', 'Venom: The Last Dance', 2024, { chronoOrder: 3205, chronoGroup: '2024' }),

  spiderVerse('spider-man-into-the-spider-verse-2018', 'Spider-Man: Into the Spider-Verse', 2018, { chronoOrder: 3301, chronoGroup: '2018', featured: true }),
  spiderVerse('spider-man-across-the-spider-verse-2023', 'Spider-Man: Across the Spider-Verse', 2023, { chronoOrder: 3302, chronoGroup: '2023' }),

  other('fantastic-four-2005', 'Fantastic Four', 2005, 'Fantastic Four', 'Fantastic Four', { chronoOrder: 3401, chronoGroup: '2005' }),
  other('fantastic-four-silver-surfer-2007', 'Fantastic Four: Rise of the Silver Surfer', 2007, 'Fantastic Four', 'Fantastic Four', { chronoOrder: 3402, chronoGroup: '2007' }),
  other('fantastic-four-2015', 'Fantastic Four', 2015, 'Fantastic Four', 'Fantastic Four', { chronoOrder: 3403, chronoGroup: '2015' }),

  other('blade-1998', 'Blade', 1998, 'Blade', 'Blade', { chronoOrder: 3501, chronoGroup: '1998' }),
  other('blade-2-2002', 'Blade II', 2002, 'Blade', 'Blade', { chronoOrder: 3502, chronoGroup: '2002' }),
  other('blade-trinity-2004', 'Blade: Trinity', 2004, 'Blade', 'Blade', { chronoOrder: 3503, chronoGroup: '2004' }),
  tv('blade-the-series-2006', 'Blade: The Series', 2006, 'Other Marvel Adaptations', 'Blade', { franchise: 'Blade', chronoGroup: '2006' }),

  other('daredevil-2003', 'Daredevil', 2003, 'Marvel Knights', 'Marvel Knights', { chronoOrder: 3601, chronoGroup: '2003' }),
  other('elektra-2005', 'Elektra', 2005, 'Marvel Knights', 'Marvel Knights', { chronoOrder: 3602, chronoGroup: '2005' }),
  other('the-punisher-2004', 'The Punisher', 2004, 'Marvel Knights', 'Marvel Knights', { chronoOrder: 3603, chronoGroup: '2004' }),
  other('punisher-war-zone-2008', 'Punisher: War Zone', 2008, 'Marvel Knights', 'Marvel Knights', { chronoOrder: 3604, chronoGroup: '2008' }),
  other('ghost-rider-2007', 'Ghost Rider', 2007, 'Other Marvel Adaptations', 'Ghost Rider', { chronoOrder: 3701, chronoGroup: '2007' }),
  other('ghost-rider-spirit-of-vengeance-2011', 'Ghost Rider: Spirit of Vengeance', 2011, 'Other Marvel Adaptations', 'Ghost Rider', { chronoOrder: 3702, chronoGroup: '2011' }),
  other('hulk-2003', 'Hulk', 2003, 'Other Marvel Adaptations', 'Other Marvel Adaptations', { chronoOrder: 3801, chronoGroup: '2003' }),

  /* ---------------- Marvel Animation · films ---------------- */
  animatedMovie('ultimate-avengers-2006', 'Ultimate Avengers', 2006, { tmdbId: 14609 }),
  animatedMovie('ultimate-avengers-2-2006', 'Ultimate Avengers 2', 2006, { tmdbId: 14611 }),
  animatedMovie('doctor-strange-sorcerer-supreme-2007', 'Doctor Strange: The Sorcerer Supreme', 2007),
  animatedMovie('next-avengers-2008', 'Next Avengers: Heroes of Tomorrow', 2008),
  animatedMovie('hulk-vs-2009', 'Hulk Vs', 2009),
  animatedMovie('planet-hulk-2010', 'Planet Hulk', 2010),
  animatedMovie('thor-tales-of-asgard-2011', 'Thor: Tales of Asgard', 2011),
  animatedMovie('big-hero-6-2014', 'Big Hero 6', 2014),
  animatedMovie('marvel-rising-secret-warriors-2018', 'Marvel Rising: Secret Warriors', 2018),

  /* ---------------- Marvel Animation · series ---------------- */
  animatedShow('x-men-evolution-2000', 'X-Men: Evolution', 2000, { universe: 'X-Men Universe', franchise: 'X-Men Animation' }),
  animatedShow('spectacular-spider-man-2008', 'The Spectacular Spider-Man', 2008, { franchise: 'Spider-Man Animation' }),
  animatedShow('wolverine-and-the-x-men-2009', 'Wolverine and the X-Men', 2009, { universe: 'X-Men Universe', franchise: 'X-Men Animation' }),
  animatedShow('iron-man-armored-adventures-2009', 'Iron Man: Armored Adventures', 2009),
  animatedShow('avengers-earths-mightiest-heroes-2010', "The Avengers: Earth's Mightiest Heroes", 2010),
  animatedShow('ultimate-spider-man-2012', 'Ultimate Spider-Man', 2012, { franchise: 'Spider-Man Animation' }),
  animatedShow('avengers-assemble-2013', 'Avengers Assemble', 2013, { tmdbId: 59427, displayTitle: "Marvel's Avengers Assemble" }),
  animatedShow('hulk-agents-of-smash-2013', 'Hulk and the Agents of S.M.A.S.H.', 2013),
  animatedShow('guardians-galaxy-animated-2015', "Marvel's Guardians of the Galaxy", 2015),
  animatedShow('marvels-spider-man-2017', "Marvel's Spider-Man", 2017, { franchise: 'Spider-Man Animation' }),
  animatedShow('spider-man-new-animated-series-2003', 'Spider-Man: The New Animated Series', 2003, { franchise: 'Spider-Man Animation' }),
  animatedShow('hit-monkey-2021', 'Hit-Monkey', 2021),
  animatedShow('modok-2021', 'M.O.D.O.K.', 2021),
  animatedShow('spidey-amazing-friends-2021', 'Spidey and His Amazing Friends', 2021),
  animatedShow('moon-girl-devil-dinosaur-2023', 'Moon Girl and Devil Dinosaur', 2023),
  animatedShow('x-men-97-2024', "X-Men '97", 2024, { universe: 'X-Men Universe', franchise: 'X-Men Animation', featured: true }),
];

module.exports = catalog;
