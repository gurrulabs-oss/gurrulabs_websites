// The ONE page registry. Imported by build.mjs (renders everything from it) and validate.mjs (checks against it). No side effects.
// To add a page: add an entry here, add its copy in build.mjs (T for home/pulse, CONTENT for content pages), rebuild, validate.
//   id        stable key (also the CONTENT key)
//   app       app folder under /<loc>/ (null = studio home)
//   type      home | app | test | guide | challenge
//   slug      last URL segment per locale (omit for home and the app page itself)
//   published, modified   hand-set 'YYYY-MM-DD'; change `modified` only when the page's text changes (feeds <lastmod>, Article dates)
//   dataPage  <body data-page> slug (names the Mixpanel view event)
//   mode      test pages: the game panel's data-mode (default: react for tests, exact for challenges)
//   card      content pages: [icon, Pulse mode colour] of its link card; registry order = card and footer order
//   listing   optional: the page quotes Play listings (price/ads labels), so the validator allows "free"/"no ads" words there
//   lkey      Lull program pages (T-039): key in PROGRAM (lull-content.mjs); the page is rendered by lullGuide() like the guides
//   locales   optional: this page's own locale list (default LOCALES); the Lull app page also ships de and it (its guides do not)
//   llms      optional EN one-liner for /llms.txt (facts only). llms.txt lists the EN URL of every page; the validator
//             treats a page as "in llms.txt" when its EN URL is listed (locale roots are listed under Optional).
export const SITE = 'https://www.gurrulabs.com';
export const LOCALES = ['en', 'es', 'fr', 'pt'];
export const HREFLANG = { en: 'en', es: 'es', fr: 'fr', pt: 'pt-BR', de: 'de', it: 'it' };
import { PAGES as CP } from './cyberpunk-content.mjs'; // the Cyberpunk page slugs live with their copy (one place per locale)
const slugs = k => Object.fromEntries(LOCALES.map(l => [l, CP[l][k].slug]));
import { GUIDES as LG, PROGRAM as LP } from './lull-content.mjs'; // the Lull guide slugs live with their copy too (T-012)
const lslugs = id => Object.fromEntries(LOCALES.map(l => [l, LG[l][id].slug]));
const PLOCS = Object.keys(LP); // locales of the Lull program pages: whatever PROGRAM has copy for (en now; es fr pt de it follow in lull-content.mjs)
const pslugs = id => Object.fromEntries(PLOCS.map(l => [l, LP[l][id].slug]));
const L = '2026-12-01'; // T-012 (Lull guides + the app page's Guides block)
const P = '2026-12-03'; // T-039 (Lull CBT page, 8-week program, week 1 lessons, bottom Play banner; the app page changes on this date; the 5 guides keep L: their text and "sources checked" date are unchanged except links, the CBT card and the banner)

const Z = '2026-11-24'; // T-011 (Cyberpunk mini case + riddles)
const D = '2026-11-05', N = '2026-11-11', X = '2026-11-18', Y = '2026-11-20'; // X = T-025 (improve guide + its back-links), Y = T-026 (caffeine guide) and T-027 (sports guide), each with its back-links
export const PAGES = [
  { id: 'home', app: null, type: 'home', published: D, modified: '2026-11-25', dataPage: 'home',
    llms: 'Studio home: the four apps and where to get each one.' },
  { id: 'pulse', app: 'pulse', type: 'app', published: D, modified: N, dataPage: 'pulse',
    llms: 'Android game with 5 modes: Exact Time, Hidden Clock, Interval, Reaction, Batak. No account, works offline. Includes a browser version of every mode, one page each.' },
  { id: 'cyberpunk-detective', app: 'cyberpunk-detective', type: 'app', published: D, modified: '2026-11-25', dataPage: 'cyberpunk-detective',
    llms: 'Free Android game on Google Play with 5 short detective cases you solve and 3 narrated classic stories; no account, works offline; game text in English, Spanish and French, audio in English.' },
  { id: 'cyberpunk-mini-case', app: 'cyberpunk-detective', type: 'challenge', mode: 'case', published: Z, modified: Z, dataPage: 'cyberpunk-mini-case', slug: slugs('case'),
    llms: 'Browser detective game: one case, "Blackout at Hawk Tower", about 8 minutes. Search the scene for 5 clues, catch the lie of each of 3 suspects by presenting the clue that contradicts it, then complete a who, how and why sentence. A case from the Cyberpunk Detective app.' },
  { id: 'cyberpunk-riddles', app: 'cyberpunk-detective', type: 'guide', published: Z, modified: Z, dataPage: 'cyberpunk-riddles', slug: slugs('riddles'),
    llms: 'Guide: 10 original murder mystery riddles in three levels (easy, medium, hard), each solvable from its own text, with the answer one tap away.' },
  { id: 'lull', app: 'lull', type: 'app', published: D, modified: P, dataPage: 'lull', locales: ['en', 'es', 'fr', 'pt', 'de', 'it'],
    llms: 'Android wellness app (not a medical device) on Google Play with sleep sounds tuned to your pitch and a daily check-in for people with tinnitus; also in German and Italian.' },
  // Lull guides (T-012): en es fr pt only; id = dataPage; registry order = footer and sibling order
  { id: 'lull-sleep-guide', app: 'lull', type: 'guide', published: L, modified: L, dataPage: 'lull-sleep-guide', slug: lslugs('sleep'),
    llms: 'Guide: how to sleep with tinnitus. A soft steady sound a little quieter than the tinnitus, the same wind-down every night, getting up after about 20 minutes awake, timer or all-night sound, when to see a doctor; about 14% of adults have tinnitus (Jarach et al. 2022); with sources.' },
  { id: 'lull-sounds-guide', app: 'lull', type: 'guide', published: L, modified: L, dataPage: 'lull-sounds-guide', slug: lslugs('sounds'),
    llms: 'Guide: white noise and other sounds for tinnitus (white, pink, brown noise, rain, fans, quiet music), why a volume a little below the tinnitus is the usual advice, and what reviews show about sound alone; with sources.' },
  { id: 'lull-night-guide', app: 'lull', type: 'guide', published: L, modified: L, dataPage: 'lull-night-guide', slug: lslugs('night'),
    llms: 'Guide: why tinnitus seems worse at night: a quiet room, attention turning inward, lying still, tiredness and worry about sleep; what is known about each; with sources.' },
  { id: 'lull-spikes-guide', app: 'lull', type: 'guide', published: L, modified: L, dataPage: 'lull-spikes-guide', slug: lslugs('spikes'),
    llms: 'Guide: tinnitus spikes. Suspected triggers (sleep, stress, caffeine, loud noise) and their mixed evidence, a printable daily log, reading a log as association not cause, and when a spike needs a doctor; with sources.' },
  { id: 'lull-earbuds-guide', app: 'lull', type: 'guide', published: L, modified: L, dataPage: 'lull-earbuds-guide', slug: lslugs('earbuds'),
    llms: 'Guide: sleeping with sound for tinnitus: bedside speaker, pillow speaker, sleep headband and sleep earbuds, pros and cons without brands, and safe volume by the WHO-ITU standard (80 dB for up to 40 hours a week for adults, time halves every 3 dB; 8 h a night is 56 h a week); with sources.' },
  // Lull program pages (T-039): en only until the other locales are written; id = dataPage; registry order = footer order after the guides
  { id: 'lull-cbt', app: 'lull', type: 'guide', published: P, modified: P, dataPage: 'lull-cbt', lkey: 'cbt', locales: PLOCS, slug: pslugs('cbt'),
    llms: 'Guide: CBT for tinnitus. A talking therapy that works on how much tinnitus bothers you, not how loud it is; in Cochrane trials it may ease the impact on quality of life (low certainty against no intervention, moderate against usual audiology care) with no data at 6 to 12 months; recommended by the 2026 US guideline and NICE; therapist, online and self-help compared; with sources.' },
  { id: 'lull-program', app: 'lull', type: 'guide', published: P, modified: P, dataPage: 'lull-program', lkey: 'program', locales: PLOCS, slug: pslugs('program'),
    llms: 'Guide: Lull’s 8-week CBT self-help program for tinnitus: one idea a week and about 10 to 15 minutes of practice on most days (our estimate, 75 to 110 minutes a week), skills that run through the weeks, week 1 in the app now, more weeks being added; not tested in a trial of its own; with sources.' },
  { id: 'lull-lesson-loudness', app: 'lull', type: 'guide', published: P, modified: P, dataPage: 'lull-lesson-loudness', lkey: 'loud', locales: PLOCS, slug: pslugs('loud'),
    llms: 'Lesson (week 1, day 1): what tinnitus is and why how loud it seems and how much it bothers you are different things; about 14% of adults have tinnitus (Jarach et al. 2022); with sources.' },
  { id: 'lull-lesson-circle', app: 'lull', type: 'guide', published: P, modified: P, dataPage: 'lull-lesson-circle', lkey: 'circle', locales: PLOCS, slug: pslugs('circle'),
    llms: 'Lesson (week 1, day 2): the CBT circle of attention, worry, tension and poor sleep that keeps tinnitus in the foreground (a model, not a proven fact), a write-down exercise that stays in the browser, and warning signs to see a doctor; with sources.' },
  { id: 'lull-lesson-relaxation', app: 'lull', type: 'guide', published: P, modified: P, dataPage: 'lull-lesson-relaxation', lkey: 'relax', locales: PLOCS, slug: pslugs('relax'),
    llms: 'Lesson (week 1, days 3 to 7): progressive muscle relaxation for tinnitus, 12 muscle groups, tense about 5 seconds and let go, about 12 minutes; aims at a calmer body, not a quieter sound; with sources.' },
  { id: 'reaction-test', app: 'pulse', type: 'test', published: D, modified: Y, dataPage: 'pulse-reaction-test', card: ['reaction', 'm-reaction'],
    slug: { en: 'reaction-time-test', es: 'test-tiempo-de-reaccion', fr: 'test-temps-de-reaction', pt: 'teste-tempo-de-reacao' },
    llms: 'Browser reaction time test: tap when the lights go out; the result is in seconds (perfect up to 0.30 s, pass under 0.40 s).' },
  { id: '3s-challenge', app: 'pulse', type: 'challenge', published: D, modified: N, dataPage: 'pulse-3s-challenge', card: ['exact', 'm-exact'],
    slug: { en: '3-second-challenge', es: 'reto-3-segundos', fr: 'defi-3-secondes', pt: 'desafio-3-segundos' },
    llms: 'Browser game: stop a stopwatch at exactly 3.00 s (pass window ±0.10 s).' },
  { id: 'hidden-clock', app: 'pulse', type: 'test', mode: 'hidden', published: N, modified: N, dataPage: 'pulse-hidden-clock', card: ['hidden', 'm-hidden'],
    slug: { en: 'internal-clock-test', es: 'test-de-10-segundos', fr: 'test-des-10-secondes', pt: 'teste-de-10-segundos' },
    llms: 'Browser internal clock test (the 10 second challenge): the clock hides when you press Start, count 10 seconds in your head and stop at 10.00 s (pass window ±0.10 s). Hidden Clock mode of Pulse.' },
  { id: 'interval', app: 'pulse', type: 'test', mode: 'interval', published: N, modified: N, dataPage: 'pulse-interval-test', card: ['interval', 'm-interval'],
    slug: { en: 'time-estimation-test', es: 'test-de-percepcion-del-tiempo', fr: 'test-estimation-du-temps', pt: 'teste-de-percepcao-do-tempo' },
    llms: 'Browser time estimation test: two signals mark a hidden gap of 0.30 to 10 s, you guess it in seconds (pass window ±0.10 s). Interval mode of Pulse.' },
  { id: 'batak', app: 'pulse', type: 'test', mode: 'batak', published: N, modified: N, dataPage: 'pulse-batak-test', card: ['batak', 'm-batak'],
    slug: { en: 'choice-reaction-time-test', es: 'juego-de-reflejos-con-luces', fr: 'jeu-de-reflexes-avec-des-lumieres', pt: 'jogo-de-reflexo-com-luzes' },
    llms: 'Browser choice reaction time test: tap 8 lights on 7 pads in sequence (Perfect up to 3.20 s, pass up to 7.20 s). Batak is the name of this mode in Pulse, not the commercial lights wall.' },
  { id: 'age-guide', app: 'pulse', type: 'guide', published: D, modified: Y, dataPage: 'pulse-age-guide', card: ['chart', 'm-reaction'],
    slug: { en: 'average-reaction-time-by-age', es: 'tiempo-de-reaccion-por-edad', fr: 'temps-de-reaction-par-age', pt: 'tempo-de-reacao-por-idade' },
    llms: 'Guide: average simple reaction time by age group, 18 to 65 (Woods et al. 2015, Table 2), what changes it, with sources.' },
  { id: 'best-apps', app: 'pulse', type: 'guide', published: '2026-11-06', modified: '2026-11-06', dataPage: 'pulse-best-apps', listing: true, card: ['list', 'accent'],
    slug: { en: 'best-reaction-time-apps', es: 'mejores-apps-de-reflejos', fr: 'meilleures-applis-temps-de-reaction', pt: 'melhores-apps-de-reflexo' },
    llms: 'Comparison: 5 reaction time apps for Android (Pulse, Reaction training, Reaction Time, Lumosity, Peak) on price, ads, modes, account and offline use, from their Google Play listings checked 2026-11-06. Gurrulabs makes Pulse.' },
  { id: 'improve-guide', app: 'pulse', type: 'guide', published: X, modified: Y, dataPage: 'pulse-improve-guide', card: ['reaction', 'm-reaction'],
    slug: { en: 'improve-reaction-time', es: 'mejorar-tiempo-de-reaccion', fr: 'ameliorer-temps-de-reaction', pt: 'melhorar-tempo-de-reacao' },
    llms: 'Guide: how to improve reaction time. Practice improves mainly the task you train, with limited transfer to other tasks; sleep loss slows responses and makes lapses over 0.5 s more frequent; age adds about 0.5 ms per year from 18 to 65 (Woods et al. 2015); with sources.' },
  { id: 'caffeine-guide', app: 'pulse', type: 'guide', published: Y, modified: Y, dataPage: 'pulse-caffeine-guide', card: ['drink', 'm-reaction'],
    slug: { en: 'caffeine-reaction-time', es: 'cafeina-tiempo-de-reaccion', fr: 'cafeine-temps-de-reaction', pt: 'cafeina-tempo-de-reacao' },
    llms: 'Guide: caffeine and reaction time. In studies, low to moderate doses (about 40 to 300 mg) went with better alertness, vigilance and reaction time; the effects may begin 15 to 30 minutes after intake and the average half-life in healthy adults is about 4 hours (EFSA 2015); with sources.' },
  { id: 'sports-guide', app: 'pulse', type: 'guide', published: Y, modified: Y, dataPage: 'pulse-sports-guide', card: ['reaction', 'm-reaction'],
    slug: { en: 'reaction-time-in-sports', es: 'tiempo-de-reaccion-en-el-deporte', fr: 'temps-de-reaction-dans-le-sport', pt: 'tempo-de-reacao-no-esporte' },
    llms: 'Guide: reaction time in sports. Sprint rules flag a reaction off the blocks under 0.100 s as a possible false start (World Athletics TR 16.6); a 2025 review of 35 studies found athletes outperformed controls in accuracy and reaction time, with martial arts and boxing showing good reaction times but poor accuracies; action video game players responded 11% faster on choice tasks (Dye et al. 2009); with the closest Pulse test for each sport and sources.' },
];

// /en/, /en/pulse/, /en/pulse/reaction-time-test/
export const path = (loc, p) => `/${loc}/${p.app ? p.app + '/' : ''}${p.slug ? p.slug[loc] + '/' : ''}`;
export const url = (loc, p) => SITE + path(loc, p);
export const fileOf = (loc, p) => path(loc, p).slice(1) + 'index.html';
