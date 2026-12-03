# SEO and AI-visibility strategy

Read before adding or changing any page. Goal: every page is found by Google and quoted by AI assistants
(ChatGPT, Gemini, Claude, Perplexity, Copilot), then sends the visitor to Google Play. Model: Raffy Web
(`~/AndroidStudioProjects/raffy_webpage/docs/ai-visibility.md`): useful pages per search intent, deep content with
sources and visible dates, structured data, llms.txt + IndexNow. Decided in T-007 (2026-11-05).

## Rules for every page (the validator enforces the starred ones)
- **One entry point per page**: each page owns one main keyword plus its own secondary searches; no page reuses
  another page's main keyword (Google should never choose between two of our pages). Add the page to the map below.
- **Palette per app**: a content page uses its app's design palette (Pulse: dark Pulse look; Cyberpunk Detective
  and Lull: their own). The home stays the studio look.
- **Direct answer under each heading**: the first sentence after every H2 answers the heading's question.
- \* **Figures next to their source**: every number carries an inline citation to a real, checked source. A figure
  the source does not state as-is is dropped, not softened. Never invent a source.
- \* **Content pages** (test, guide, challenge, comparison): visible "Sources" section with ≥ 3 outbound links,
  visible published/updated date (`<time datetime>`), same dates in JSON-LD, ≥ 3 internal links, link to the app page.
- \* **Static HTML**: all text, tables, FAQ, sources and links are in the HTML; only games need JavaScript.
- \* **Unique `title` and meta description** per page and locale; title ≤ ~60 chars, description ≤ ~155.
- \* **All 4 locales** (en, es, fr, pt-BR), translated slugs, reciprocal hreflang + x-default (en).
- \* **JSON-LD matches what is visible**: Organization (home), MobileApplication (app page), WebApplication
  (playable test), Article with `citation` (guide), BreadcrumbList (every non-home page).
- Health topics (Raffy, Lull, reaction-time norms): educational tone, "not a diagnosis" note, no promises.
  Lull: never "cure"/"eliminate" tinnitus.
- Copy facts about an app only from its Lead or repo (`domain.md`).

## How the discovery files are produced (never edit by hand)
- One page registry: `scripts/pages.mjs` (id, app, type, translated slugs, `published`/`modified`, `dataPage`,
  llms one-liner). Copy and sources live in `scripts/build.mjs` (`CONTENT`).
- `node scripts/build.mjs` writes every page plus `sitemap.xml` (per-page `lastmod` = `modified`, hreflang
  alternates), `robots.txt` (all search and AI bots explicitly allowed, incl. training bots, decided Q3),
  `llms.txt` (llmstxt.org format, facts only, never "recommend X" instructions) and JSON-LD.
- Bump a page's `modified` only when its text changes; that keeps sitemap dates honest and stable between runs.
- IndexNow: key file `<key>.txt` at the root; `.github/workflows/indexnow.yml` waits for the GitHub Pages
  build of each push to `main`, then `scripts/indexnow.mjs --changed <previous sha>` submits only the pages whose
  HTML changed. Dry run: `node scripts/indexnow.mjs --dry-run`.
- `node scripts/validate.mjs` must print `validate: OK`; it fails on a missing locale, broken hreflang, a page
  missing from sitemap/llms.txt (or a stale entry), duplicate titles, bad JSON-LD, missing sources/date, broken
  internal links, missing bots in robots.txt. A page ticket is not done until it passes.

## Keyword map (one entry point per page)
| Page | Main keyword (en / es / fr / pt) | Secondary | Intent | Does not compete with |
|---|---|---|---|---|
| Pulse app | Pulse app / app Pulse / appli Pulse / app Pulse; "reflex app Android" | timing game, reaction time app Android | wants an app | no "test" or "challenge": those go to the playable pages |
| Reaction test | reaction time test / test de tiempo de reacción / test de temps de réaction / teste de tempo de reação | online reflex test, measure reaction time | wants to play now | no "by age"/"average": that is the guide |
| Age guide | average reaction time by age / tiempo de reacción medio por edad / temps de réaction moyen par âge / tempo de reação médio por idade | normal reaction time, what is a good reaction time | wants to know / compare | no game; links to the test instead |
| 3 s challenge | 3 second challenge / reto de los 3 segundos / défi des 3 secondes / desafio dos 3 segundos | stop the stopwatch at 3 seconds | wants a challenge | time sense, not reflexes: no keywords shared with the test |
| Batak (choice reaction) test | choice reaction time test / juego de reflejos con luces / jeu de réflexes avec des lumières / jogo de reflexo com luzes | en: reaction lights game, reflex light game online; es: tiempo de reacción de elección, entrenamiento de reflejos visuales, test de reflejos con luces; fr: temps de réaction de choix, entraînement des réflexes visuels, test de réflexes lumières; pt: tempo de reação de escolha, treino de reflexo visual, teste de reflexo com luzes | wants to play now | EN H1 leads with "choice" so it does not duplicate the Reaction test's main; "Batak" only as Pulse's mode name, never as the page keyword |
| Hidden Clock (internal clock) test | internal clock test (H1 also "10 second challenge") / test de 10 segundos / test des 10 secondes / teste de 10 segundos | en: 10 second challenge, count 10 seconds in your head, 10 second test; es: reloj interno, contar 10 segundos mentalmente, parar el cronómetro en 10 segundos; fr: horloge interne, compter 10 secondes dans sa tête, arrêter le chrono à 10 secondes; pt: relógio interno, contar 10 segundos de cabeça, parar o cronômetro em 10 segundos | wants a challenge | no "time perception" (Interval owns it); not "test del reloj" (clinical clock-drawing test) nor "reto de los 10 segundos" (viral puzzles) |
| Interval (time estimation) test | time estimation test / test de percepción del tiempo / test d'estimation du temps / teste de percepção do tempo | en: time perception test, guess the time game, guess the seconds; es: estimación del tiempo, adivinar cuántos segundos han pasado; fr: perception du temps test, estimer une durée, combien de secondes se sont écoulées; pt: estimação de tempo, estimar quantos segundos se passaram, noção de tempo teste | wants to play now / know | no "internal clock" (Hidden Clock owns it) |
| Best reaction time apps (comparison) | best reaction time app Android / mejor app de reflejos Android / meilleure application temps de réaction Android / melhor app de reflexo Android | best reflex apps, reaction time apps compared | wants to choose an app | takes the "best … app" searches; does not compete with the Pulse app page, which keeps "reflex app Android" |
| Improve reaction time guide (T-025) | how to improve reaction time / cómo mejorar el tiempo de reacción / comment améliorer son temps de réaction / como melhorar o tempo de reação | reaction time training, how to get faster reflexes, reaction time exercises (and native equivalents) | wants to know / get faster | no "reaction time test" (test), "average/normal reaction time" (age guide), "best reaction time app" (comparison), the Batak secondaries (entrenamiento de reflejos visuales, entraînement des réflexes visuels, treino de reflexo visual), caffeine (GWEB-026) or per-sport reaction time (GWEB-027); no game, links to the tests |
| Reaction time in sports guide (T-027) | reaction time in sports / tiempo de reacción en el deporte / temps de réaction dans le sport / tempo de reação no esporte | en: sprint start reaction time, goalkeeper reaction time, tennis serve return, boxer reaction time, esports reaction time; es/fr/pt: the same sports in each language | wants to know / compare | no "reaction time test", "average/normal reaction time", "best reaction time app", "how to improve reaction time"/training or caffeine; training stays one paragraph linking to the improve guide; no game |
| Caffeine guide (T-026) | caffeine and reaction time / cafeína y tiempo de reacción / caféine et temps de réaction / cafeína e tempo de reação | does coffee improve reflexes, energy drinks and reaction time, how long caffeine takes to work (and native equivalents) | wants to know | no "reaction time test" (test), "average/normal reaction time" (age guide), "best reaction time app" (comparison), "how to improve reaction time" (improve guide) or per-sport reaction time (GWEB-027); no game, links to the tests; doses only as "the study gave X", no advice |
| Cyberpunk Detective app | cyberpunk detective game / juego de detectives cyberpunk / jeu de détective cyberpunk / jogo de detetive cyberpunk | detective mystery game Android, audio crime stories, solve a case | wants an app | no "reaction", "reflex" or "tinnitus" keywords; no overlap with Pulse rows |
| Cyberpunk mini case (T-011) | detective game online / juego de detectives online / jeu d'enquête en ligne / jogo de detetive online | solve a murder case, detective game in the browser, whodunit, interrogate suspects (and native equivalents) | wants to play now | no "cyberpunk detective game" (app page owns it); no "riddles" (riddles page) |
| Cyberpunk murder riddles (T-011) | murder mystery riddles / acertijos de asesinatos / énigmes policières / enigmas de assassinato | with answers, short whodunit, detective riddles (and native equivalents) | wants to read / solve | no "detective game online" (mini case); no case spoilers |
| Lull app | tinnitus sleep sounds app / app de sonidos para dormir con acúfenos / application sons pour dormir acouphènes / app de sons para dormir com zumbido | daily check-in, sleep sounds with a timer, your own patterns (es/fr/pt not re-checked in T-012) | wants an app | live on Play: Play badge CTA. Drops "sleep with tinnitus" (guide 1 owns it); no "white noise" (guide 2) or any guide keyword; no "cure/eliminate/treat/reduce" wording |
| Lull guide 1: sleep (T-012) | how to sleep with tinnitus / dormir con tinnitus (also "cómo dormir con tinnitus") / comment dormir avec des acouphènes / como dormir com zumbido no ouvido | en: how to fall asleep with tinnitus, can't sleep tinnitus, bedtime routine; es: acúfenos y sueño, tinnitus insomnio; fr: acouphènes insomnie, acouphènes sommeil; pt: zumbido no ouvido insônia, não consigo dormir com zumbido | wants to know / cope | how, not why (guide 3) and not what to play (guides 2, 5): no "ruido blanco/bruit blanc/ruído branco", no "app" |
| Lull guide 2: sounds (T-012) | white noise for tinnitus / ruido blanco para tinnitus / bruit blanc acouphènes / ruído branco para zumbido | en: brown noise, pink noise, tinnitus sleep sounds, rain; es: ruido marrón/rosa tinnitus, sonidos para tinnitus; fr: bruit rose/brun acouphènes, musique pour acouphènes; pt: ruído marrom/rosa zumbido, sons para zumbido no ouvido | wants to know what to play | what to play, not on what device (guide 5) and no "cure/eliminate/curar/éliminer" long tails; evidence stated as low certainty |
| Lull guide 3: night (T-012) | tinnitus worse at night / zumbido en el oído de noche / acouphènes le soir / zumbido no ouvido à noite | en: tinnitus louder at night, why is tinnitus worse at bedtime; es: tinnitus de noche, acúfenos de noche; fr: acouphènes plus forts le soir, acouphènes allongé; pt: zumbido ao deitar, por que o zumbido piora à noite | wants to know why | why only; tips link to guide 1; not "spikes" (guide 4) |
| Lull guide 4: spikes (T-012) | tinnitus spike / tinnitus empeora / acouphènes qui augmentent / zumbido no ouvido piora | en: tinnitus spikes how long, tinnitus caffeine, tinnitus diary; es: pico de tinnitus, tinnitus cafeína; fr: acouphène qui augmente sans raison, acouphène caféine; pt: café piora zumbido no ouvido, zumbido no ouvido aumentou | wants to know / log | what makes it vary; not "worse at night / de noche / à noite / ao deitar" (guide 3); association, never cause; es/fr/pt drafts ("pico de acúfenos", "pic d'acouphènes", "piora do zumbido") dropped after autocomplete |
| Lull guide 5: sleep earbuds (T-012) | tinnitus sleep earbuds / auriculares para dormir con tinnitus / dormir avec des écouteurs acouphènes / fone para dormir com zumbido | en: sleep headphones tinnitus, pillow speaker tinnitus, can sleeping with headphones cause tinnitus; es: dormir con auriculares es malo; fr: dormir avec des écouteurs dangereux; pt: dormir com fone de ouvido faz mal, fone de ouvido causa zumbido no ouvido | wants to know what to play it on | hardware + safe volume only; no brands, no ranking, no "best"; es/fr/pt have almost no tinnitus-specific demand (head terms used) |
| Lull CBT page (T-039) | CBT for tinnitus / terapia cognitivo conductual para el tinnitus / TCC acouphènes / terapia cognitivo-comportamental para zumbido no ouvido / Verhaltenstherapie bei Tinnitus / terapia cognitivo comportamentale per l'acufene | en slug `cbt-for-tinnitus`; keyword checks 2026-12-03 in `.lead/attachments/T-039/` (SERP titles; volumes unverified). en live 2026-12-03, other locales next |
| Lull 8-week program (T-039) | CBT program for tinnitus (8-week as modifier; no SERP owns it) / programa de TCC para el tinnitus / programme TCC pour acouphènes / programa de TCC para zumbido no ouvido / Tinnitus Verhaltenstherapie Programm / programma di terapia cognitivo comportamentale per l'acufene | en slug `cbt-program-for-tinnitus`; low competition, low volume |
| Lull lesson 1 (T-039) | tinnitus loudness vs distress / tinnitus volumen y malestar / acouphènes : volume et gêne / zumbido no ouvido: volume e incômodo / Tinnitus Lautstärke und Belastung / acufene volume e fastidio | en slug `tinnitus-loud-vs-bothersome`; pt/it phrasing not SERP-checked, recheck when building |
| Lull lesson 2 (T-039) | why do I notice my tinnitus (more when stressed) / por qué noto más el tinnitus / pourquoi j'entends mes acouphènes plus fort / por que o zumbido piora com o estresse / Tinnitus ständig wahrnehmen / perché sento di più l'acufene | en slug `why-you-keep-noticing-tinnitus`; must not target "worse at night/spikes" (guides 3 and 4) |
| Lull lesson 3 (T-039) | progressive muscle relaxation for tinnitus / relajación muscular progresiva para el tinnitus / relaxation musculaire progressive pour acouphènes / relaxamento muscular progressivo para zumbido no ouvido / progressive Muskelentspannung bei Tinnitus / rilassamento muscolare progressivo per l'acufene | en slug `progressive-muscle-relaxation-for-tinnitus`; must not target sleep (guide 1) or sound (guide 2) |

## Clusters per app (next batches, by priority)
| # | App | Cluster | Intent | Page type | Priority | Ticket |
|---|---|---|---|---|---|---|
| 1 | Pulse | reaction & timing tests (batch 1: test, age guide, 3 s challenge) | play now / know | playable test, guide | done | GWEB-007 |
| 2 | Pulse | more playable tests: lights wall (Batak), "count seconds in your head" (Hidden Clock), time estimation (Interval) | play now | playable test + short guide | done (2026-11-11) | GWEB-009 |
| 3 | Pulse | "best reaction time / reflex app for Android" | choose an app | comparison ("best app") with honest criteria | done (2026-11-06) | GWEB-010 |
| 4 | Cyberpunk Detective | detective / mystery puzzle games, "solve a case" playable hook | play now / choose a game | playable mini case + riddles page (comparison → GWEB-029) | done (2026-11-24) | GWEB-011 |
| 5 | Lull | tinnitus and sleep: 5 educational guides (sleep, sounds, night, spikes, earbuds) x 4 locales | know / cope | guide with sources | built in GWEB-012 (research 2026-12-01; Lull is live on Play, Play-badge CTA) | GWEB-012 |
| 5b | Lull | CBT: page + 8-week program + 3 week 1 lessons (T-039); en/es/fr/pt/de/it | know / cope / try | guide with sources + instruments | built 2026-12-03 in GWEB-039 | GWEB-039 |
| - | Raffy | none here: Raffy's SEO lives on raffyparenting.com; this site only links out | - | - | - | - |

## Lull guides: research notes (T-012, 2026-12-01)
Full claim-by-claim check (claim, source, quote): `.lead/attachments/T-012/sources.md`. What matters for later pages:
- **Keywords**: Google autocomplete per locale (suggest endpoint, seed plus variants) and SERP titles. en is strongest (8-10 suggestions for all five mains). es: "tinnitus" is far richer than "acúfenos" or "zumbido en el oído" ("dormir con tinnitus" 10 vs 1 vs 1; "ruido blanco para tinnitus" 10 vs 3), except at night ("zumbido en el oído de noche" 4 vs "tinnitus de noche" 2). "Acúfenos" is the clinical word (AAO-HNSF Spanish handouts) and stays in the copy. fr and pt-BR use one word each ("acouphènes", "zumbido no ouvido"). Spikes and earbuds have almost no demand in es/fr/pt: the picks follow the nearest head terms and traffic will be small.
- **Cite the 2026 AAO-HNSF tinnitus update** (Otolaryngol Head Neck Surg 2026;175 Suppl 1, doi 10.1002/ohn.70417), not the 2014 guideline: it "may recommend sound enrichment" (option) and recommends CBT. NICE NG155 made no recommendation on sound therapy. Never write "not recommended" for sound, and never "UK guideline says consider sound".
- **Evidence wording for sound alone**: Cochrane (Sereda 2018, ear-level devices, 8 trials, 590 people) found no evidence of benefit over waiting list, placebo or information; GRADE low. CBT (Fuller 2020): low certainty vs no treatment, moderate vs audiological care. Sound "a little quieter than the tinnitus", device types and the quiet-bedroom explanation come from patient information (Tinnitus UK, AAO-HNSF patient guides, NHS), not trials: say so.
- **Safe volume**: WHO-ITU standard, 80 dB for 40 h per week (adults; 75 dB children), 3 dB exchange rate; 8 h x 7 nights = 56 h fits at about 78.5 dB (our arithmetic, labelled as such).
- **"We found no study" claims** are only allowed with "(PubMed search, 1 Dec 2026)". A few existed (noise-colour comparisons, one RCT of sleep-time sound devices), so check before writing a new one.
- **Red flags** come from NHS, NICE NG155 and the WHO tinnitus Q&A (sudden, one ear, pulsing, sudden hearing loss, dizziness, affecting sleep or mood), not from the 2014 US guideline.
- doi.org links to Wiley/JAMA answer 403 to scripts; verify through PubMed efetch (see `.lead/agent-notes.md`). entnet.org carries a no-AI-use notice: link and paraphrase, do not copy.

## AI-presence baseline (run monthly)
Fresh logged-out session per assistant, web search on, no memory. Paste the prompt verbatim; record `Y/N`
mentioned and the cited gurrulabs.com or Play URL (or `-`). Put the run date above the table.

| # | Prompt | ChatGPT | Gemini | Claude | Perplexity | Copilot |
|---|---|---|---|---|---|---|
| en1 | reaction time test online | | | | | |
| en2 | what is the average reaction time by age | | | | | |
| en3 | 3 second stopwatch challenge | | | | | |
| en4 | best reflex game app for android | | | | | |
| en5 | choice reaction time test online | | | | | |
| en6 | reaction lights game browser | | | | | |
| en7 | how does choice reaction time change with number of options | | | | | |
| en8 | reflex light game for Android | | | | | |
| en9 | internal clock test online | | | | | |
| en10 | 10 second challenge stop timer at 10.00 | | | | | |
| en11 | does counting in your head make you more accurate at timing | | | | | |
| en12 | how accurate is your internal clock | | | | | |
| en13 | time estimation test online | | | | | |
| en14 | guess the time test seconds | | | | | |
| en15 | why do short intervals feel longer central tendency | | | | | |
| en16 | time perception test game Android | | | | | |
| en17 | how to improve reaction time | | | | | |
| en18 | caffeine and reaction time | | | | | |
| en19 | reaction time in sports | | | | | |
| en20 | detective game online free in browser | | | | | |
| en21 | murder mystery riddles with answers | | | | | |
| es1 | test de tiempo de reacción | | | | | |
| es2 | tiempo de reacción medio por edad | | | | | |
| es3 | reto de los 3 segundos cronómetro | | | | | |
| es4 | cómo mejorar el tiempo de reacción | | | | | |
| es5 | cafeína y tiempo de reacción | | | | | |
| es6 | tiempo de reacción en el deporte | | | | | |
| es7 | acertijos de asesinatos con respuesta | | | | | |
| fr1 | test de temps de réaction | | | | | |
| fr2 | comment améliorer son temps de réaction | | | | | |
| fr3 | caféine et temps de réaction | | | | | |
| fr4 | temps de réaction dans le sport | | | | | |
| pt1 | teste de tempo de reação | | | | | |
| pt2 | como melhorar o tempo de reação | | | | | |
| pt3 | cafeína e tempo de reação | | | | | |
| pt4 | tempo de reação no esporte | | | | | |

## Manual steps (owner, once)
Google Search Console: submit `https://www.gurrulabs.com/sitemap.xml`. Bing Webmaster Tools: import the site
from Search Console (covers Copilot). After the first deploy, check the IndexNow GitHub Actions run succeeded.
