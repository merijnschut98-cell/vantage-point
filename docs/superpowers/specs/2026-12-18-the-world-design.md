# De Wereld / The World: design (queue item 7)

Status: design only. Merijn has not answered the decisions yet. The design holds under the recommended options; where another option changes it, a line marked **If D<n> = x** says what changes. No lesson content and no app code in this commit.

Read for this design: `CLAUDE.md`; the live plan `docs/superpowers/plans/2026-11-18-v18-merijn-improvements.md` (queue item 7 and "New subject \"The World\" (Merijn, 6 Dec)"); addendum 14 Nov (3) of `2026-11-13-v17-big-picture-design.md`; the micro-lesson (10 Dec), clarity (12 Dec), why (12 Dec) and look-and-feel (13 Dec, "Paintings on request") specs; the perf subject design (13 Dec), whose structure this follows; and the code: `src/content/courses/index.js`, `banklist.js`, `maps/index.js`, `maps/speak.js`, `validate.js`, `src/core/storage.js`, `flair.js`, `today.js`, `badges.js`, `coursereview.js`, `course.js` (`questionById`), `src/ui/subjectbar.js`, `home.js`, `flairui.js`, `due.js`.

Merijn, 6 Dec: "een nieuwe module: 'The World'. Dit is algemene kennis over de wereld, met een aparte AI gestuurde module die recente dingen meeneemt. Dit kan over bedrijven gaan, politiek, geografisch, economisch, en nog veel meer. Het gaat erom dat een gebruiker op een speelse manier de wereld leert kennen. [...] Verder invulling laat ik aan jou, maar 1 ding is belangrijk: het doel is het wereldbeeld en wereldkennis van de gebruiker vergroten."

## 1. Purpose and the learner

The learner is Merijn: 28, Dutch, a Lean consultant who works among engineers and managers. He reads on his phone in spare minutes. At lunch, in a car to a client, before a steering meeting, people talk about the interest rate, the cabinet, tariffs, ASML, the gas price, a war, a takeover. He wants to follow that talk, add something sensible, and ask a sharp question. He does not want to become an economist or a political scientist.

**Goal.** A bigger and more accurate picture of the world: how it works (mechanisms), where things are (geography), who decides (power), how money and companies move (economy), and what is happening now, tied to the lasting picture.

Goals:

1. Lasting knowledge in five modules, at four levels, with whys, in micro lessons, like the other subjects.
2. A playful feel: short items, "hoger of lager", "welk land", map questions, a feeling of discovery.
3. "Wereld nu": a pack of recent events every two weeks, each item hooked to a lasting topic, so the news teaches the lasting picture instead of replacing it.
4. Views, not verdicts, on anything contested.

Non-goals:

- No live news feed, no push alerts, no breaking news. A pack is at most two weeks behind, by design.
- No AI call from the phone and no API key in the app (no secrets, works offline).
- No calculations beyond simple one-step comparisons (the Engineering rule applies).
- No full history course in v1 (D2).
- No films in v1 (section 2.4).

Anti-goals:

- **A quiz of trivia.** Capital cities and dates without a why are cheap to write and useless at the coffee machine. Every fact is there because it explains something or because people use it in conversation.
- **A news app in disguise.** If "Wereld nu" grows and the modules stall, the subject has failed.
- **Taking sides.** The app never tells Merijn which party, policy or country is right.
- **Stale facts taught as lasting.** A lesson that names the current prime minister or this year's interest rate is wrong within a year.

## 2. Fields, modules and the four levels

### 2.1 What the four levels mean in this subject

Adapted from addendum 3 for general knowledge:

- **Basis**: what the thing is, where it is, the words people use, a picture or worked example. Assumes nothing.
- **Werkkennis**: how it works (the mechanism) and how to read the news about it. A simple example and simple numbers.
- **Gevorderd**: the trade-offs, the exceptions, why experts disagree, and the Dutch and European angle.
- **Expert**: what a well-informed person weighs: several lenses, the limits of the data, and the questions that sound credible to a manager or engineer.

A topic whose four levels cannot be told apart is merged or dropped.

### 2.2 Fields and modules

Subject id `world`. Three fields, five lasting modules, plus "Wereld nu":

| Field (map zone) | Module | Id |
|---|---|---|
| Hoe de wereld werkt / How the world works | Hoe dingen werken / How things work | `world.how` |
| | Aarde en kaart / Earth and map | `world.earth` |
| Geld, macht en bedrijven / Money, power and business | Geld en economie / Money and the economy | `world.money` |
| | Macht en politiek / Power and politics | `world.power` |
| | Bedrijven en markten / Companies and markets | `world.business` |
| Wereld nu / The world now | Wereld nu / The world now | `world.now` |

Changes from the first proposal, with reasons:

- **"Macht en politiek" instead of "Macht en bestuur".** Merijn named politics; "bestuur" sounds like only the Dutch system.
- **"Hoe we hier kwamen" (turning points of history) is not in v1.** It is the hardest to keep neutral and the furthest from his daily conversations. Each module already teaches the history its topics need (why the EU exists, why the euro came). It can come later as a sixth module (`world.history`, a `coming` place on the map). D2. (29 December: written and wired as `world.history`, four topics, after Power and politics; plan `docs/superpowers/content/briefs/world-history.md`.)
- **Overlap with Engineering is avoided on purpose.** "Hoe dingen werken" teaches everyday phenomena (fire, weather, the body, chips), not plant technology. Energy markets, grid and cost engineering stay in Engineering and are cross-linked, not repeated.

Each module has four topics, so 16 lessons each, 80 in total, plus a bank per module. (29 December: `world.power` got a fifth topic, war then and now, so 20 lessons and 60 test items.)

### 2.3 The topics per module (the level proposal)

#### `world.how`: Hoe dingen werken

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| Vuur en energie | The fire triangle: fuel, oxygen, heat; why water and a lid put a fire out | Energy changes form (chemical, heat, motion, electric) and some is always lost as heat | Energy density: why oil, batteries and hydrogen suit different uses | Judging an energy claim: orders of magnitude, whole-chain losses, the questions that expose a too-good-to-be-true plan |
| Weer | Air pressure, warm and cold air, fronts: why it rains | Reading a forecast: chance of rain, KNMI code colours, why a radar is better for the next hour | Why forecasts fail after about ten days: chaos and ensemble forecasts | Weather versus climate; how scientists say whether an extreme event was made more likely, and what such a claim does not say |
| Het lichaam | The main systems: heart and blood, lungs, digestion, immune system | Sleep, stress and food: how the body gets energy and recovers | Vaccines and antibiotics: how each works and why resistance grows | Reading a health claim: relative versus absolute risk, study types, why one study rarely settles it |
| Chips, internet en AI | What happens when you open a website: your phone, the network, a server | GPS and mobile networks: how your phone knows where it is | Chips: why they are so hard to make and why a few firms (ASML, TSMC) matter | What a language model is and is not, its energy and data use, and the sensible questions about AI at work |

Cross-links: `eng.itbasics` (networks), `eng.industry40` (AI in plants).

#### `world.earth`: Aarde en kaart

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| De kaart | Continents, oceans, the big countries, where the Netherlands sits | Map projections (why Greenland looks huge), time zones, why many borders are straight lines | Chokepoints: Suez, Hormuz, Malacca, Panama, the Bosporus, and what a closure does to prices | Geography as a lens on strategy (access to sea, buffer zones), and the limits of that lens |
| Klimaat | Climate zones, why the equator is warm, the seasons | The greenhouse effect as a mechanism; where CO2 comes from | Sea level and the Netherlands: dikes, the Delta Works, adapting versus moving | How the IPCC builds its reports, what scenarios and ranges mean, how to talk about it calmly with a doubter |
| Grondstoffen en water | Where oil, gas, metals and food come from | Critical raw materials (lithium, rare earths) and why refining is concentrated | Groningen gas, water stress and food security: when a resource becomes a problem | Dependency risk for European industry, and the "resource curse": why a rich resource can make a country poorer |
| Mensen en steden | Population, the biggest countries and cities | Ageing and the demographic transition: why birth rates fall | Migration: push and pull, the Dutch numbers with their source and year | What demographics mean for labour shortages, cities and pensions, and the questions behind a headline number |

#### `world.money`: Geld en economie (pilot, D3)

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| Geld en inflatie | What money is; inflation as prices going up | How CBS measures inflation; demand and an energy shock (2022) as causes | The ECB and the interest rate as its lever: how a rate change reaches prices | The trade-offs (jobs, debt, savers), why the target is 2 percent, and where economists disagree |
| Rente, schuld en de staat | Interest, a loan, a mortgage | The government budget: deficit versus debt | Government bonds: why Italy pays more than Germany; the EU budget rules | Debt that can or cannot be carried, and the Dutch pension change (Wtp) in outline |
| Groei en werk | What GDP measures | Recession, unemployment, productivity | Why productivity drives wages, and why the Dutch labour market is tight | The limits of GDP and the CBS "brede welvaart" monitor |
| Handel | Imports, exports, and why countries trade | Tariffs and trade blocs; the Netherlands as a trading country (Rotterdam) | Supply-chain shocks, reshoring, sanctions | Geo-economics: export controls on chips, dependency, the US, China and the EU |

Calculations: at most two simple one-step items per bank (a percentage, a comparison), as in Engineering.

#### `world.power`: Macht en politiek

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| Nederland bestuurd | Tweede Kamer, cabinet, coalition, elections | How a law is made; Eerste Kamer, provinces, municipalities, water boards | Forming a cabinet, the coalition agreement, why cabinets fall | The polder model, lobbying, and the advisers (Raad van State, SER, CPB): how a client's sector gets heard |
| De Europese Unie | What the EU is, its members, the euro | Commission, Parliament, Council: who does what | How an EU law reaches a factory: directive versus regulation (links to NIS2 and the Machinery Regulation in Engineering) | Majority versus unanimity, enlargement, and the tension between national and European power |
| Staatsvormen en verkiezingen | Democracy, autocracy, monarchy; president versus prime minister | Electoral systems: proportional, first past the post, the US electoral college | How democracies weaken or recover, and how indices such as V-Dem measure it (with their critics) | Reading polls and results; why each system produces its own party landscape |
| Internationale orde en conflict | The UN, NATO and what they are for | The Security Council and the veto; NATO Article 5 | Why wars start and end: deterrence, the security dilemma, sanctions | Three lenses (realism, liberalism, constructivism) to read the same news in more than one way |
| Oorlog toen en nu (added 29 December) | What we call a war: conflict, war, ceasefire, peace, and the two rules | Three wars that are over, and three ways the fighting stopped | The wars of today (Ukraine, Sudan) and how they differ from the past | Reading war news: death counts, legal terms, disputed causes and ends, each with its holders |

Lasting lessons name institutions and rules, never current office holders or current poll numbers (section 4).

#### `world.history`: Hoe we hier kwamen (added 29 December)

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| De grote versnelling | The bend in the line of income | When a machine pays, and what it did to work | Four answers to "why there" | How old figures are known; who gets the climate bill |
| Rijken en hun einde | What a colonial empire was, and the Dutch one | How it paid and how it ended | What the Netherlands has said since 2020, and who disagrees | What empires left, and who wrote the record |
| Twee wereldoorlogen | Two wars in outline | From one war to the next | What historians argue about | The past as an argument |
| Koude Oorlog en daarna | Two blocs | Why it stayed cold, and where it did not | The 1990s from several capitals | Who won, and is there a new one |

#### `world.business`: Bedrijven en markten

| Topic | Basis | Werkkennis | Gevorderd | Expert |
|---|---|---|---|---|
| Hoe een bedrijf verdient | Revenue, costs, profit | Margin: why a supermarket earns cents per euro and a software firm much more | Business models: platform, subscription, razor and blade, network effects | Moats: why some industries (airlines) rarely make money and others do |
| Eigendom en de beurs | A share, the stock exchange, the AEX | Market value and dividend; why a price moves on expectations | Private equity, family firms and cooperatives (Rabobank, FrieslandCampina): what changes for a client after a buyout | Shareholder versus stakeholder, governance, activist investors |
| Ketens en grote spelers | A supply chain from raw material to shelf | The big Dutch and European firms and what they make (ASML, Shell, Unilever, Philips, Ahold Delhaize) | Concentration: why a few firms hold a whole chain, and what that means when one fails | Competition rules: the ACM, EU antitrust, the rules for big tech platforms (DMA) |
| Markten en prijzen | Supply and demand, price | Monopoly and oligopoly: why prices differ between markets | Market failure: costs that nobody pays (pollution) and the EU CO2 market | When governments step in and when they should not: the arguments on each side |

Cross-links: `eng.cost` (cost price), `pm.consult` (clients).

### 2.4 Pilot module: `world.money` (D3)

Why Geld en economie first:

- **Most conversation value.** Inflation, interest, wages and tariffs come up in every canteen and steering group, and link to his work (productivity drives wages).
- **Stable mechanisms with strong sources.** CBS, DNB, the ECB, the CPB and Eurostat publish primary numbers with dates. Lower risk of factual error than politics.
- **Least contested of the society modules.** It tests the neutrality rules (the ECB debate, tariffs) at a moderate level before politics.
- **Natural hooks for the first pack.** Rate decisions, inflation figures and tariff news happen every two weeks, so "Wereld nu" has a lasting topic to point at from day one.

**If D3 = b (Aarde en kaart):** the most playful start, and it needs the map-pin kind (D6) sooner. **If D3 = c (Macht en politiek):** the highest neutrality risk first; the first topic then gets an opus review, and so does the second.

### 2.5 Content rules (as in every subject)

- Proposal first: the tables above are the proposal Merijn sees. A writer brief per topic repeats the four lines.
- Micro lessons from the start: 3 to 8 parts per lesson, a `why` per teach block (the mechanism, 6 to 40 words), a simpler text per block for "Snap ik niet", clarity standard (one idea per paragraph, the why before the number, every term explained).
- At least 80 percent tap kinds; at most one gap per lesson, one short word or number.
- A practice bank per module, new questions preferred, at most 20 percent `variant:`, never a lesson question as it stands.
- Pictures: static figures where a structure helps (a map with chokepoints, the EU triangle, a supply chain). Paintings on request: a subject header painting and a "Wereld nu" card painting, prompts written at build time, with tinted placeholders until they arrive.
- Films: none in v1. No topic above needs motion more than a picture. A later candidate, decided with Merijn: how a rate change travels through the economy.
- **Volatile facts.** A lasting lesson may hold a fact that can change within two years (a rank, a size, a share of trade) only with "(stand <maand jaar>)" in the text and a `checkBy` date in the module meta. The validator lists modules past `checkBy`; the integrator rechecks them.

## 3. "Wereld nu"

### 3.1 How a pack is made

No API key in the app and no AI call from the phone. A **scheduled session** (a Claude Code cloud session with web access, started by a scheduled task) writes a pack every two weeks (D4):

1. **Writer** (`sonnet`): searches the last two weeks in the source tiers of section 4.3, picks 8 to 10 items over at least four of the five modules, writes each in nl and en, with sources and dates, and runs the pack validator.
2. **Fact check by a fresh reviewer** (`sonnet`; `opus` for the first pack and for any item on an election or an armed conflict): opens every source URL, checks every number, date and name against it, checks the hedge level and the neutrality rules, and rejects or rewrites an item that fails. An item that cannot be confirmed is dropped, not softened.
3. **Integrator**: `node src/content/courses/validate.js` (which runs the pack checks), `npm test`, `bash scripts/shellcheck.sh`, removes expired packs, adds the new pack to `SHELL`, bumps `CACHE`, commits and pushes.

Writer rule: **every fact comes from a source fetched in that session, never from memory.** A model's training data is months old; memory is where stale and wrong facts come from.

**The integrator cannot start a scheduled job without Merijn's go** (D4). Until then a pack is made only when he asks, by the same three steps in a normal session.

### 3.2 File layout

```
src/content/courses/world/now/index.js        // the live packs: [{ id, published, expires }]
src/content/courses/world/now/d20261228.js    // one pack, both languages in one file
```

One file per pack with nl and en side by side (unlike lessons, which have a file per language): the numbers, dates and sources appear once, so the two languages cannot drift apart, and the reviewer checks each fact once. `index.js` holds only live packs; a pack leaves the index and `SHELL` when all its items have expired. Old packs stay in git history.

### 3.3 Pack format

```js
export default {
  id: 'world.now.d20261228',          // a lesson id: moduleOf → world.now, subjectOf → world
  published: '2026-12-28',
  expires: '2027-02-22',               // = the latest item expiry; at most 12 weeks after published
  items: [
    {
      id: 'i3',                         // ^i[1-9]\d*$, the part id; never reused in the pack
      module: 'world.money',            // the lasting module
      topic: 'inflation',               // a topic id in that module (validator checks it exists)
      lesson: 'world.money.ecb',        // optional: the lesson the "waarom het ertoe doet" link opens
      title: { nl: 'ECB verlaagt de rente', en: 'ECB cuts its rate' },           // at most 6 words
      text: { nl: '...', en: '...' },  // what happened, 40 to 90 words, plain, dated
      why: { nl: '...', en: '...' },   // why it matters, tied to the lasting topic, 15 to 40 words
      views: [                          // required when contested: true; 2 to 4 entries
        { who: { nl: 'Voorstanders', en: 'Supporters' }, view: { nl: '...', en: '...' } },
      ],
      contested: false,
      hedge: 'confirmed',               // confirmed | reported | estimate | forecast
      asOf: '2026-12-18',               // the date the facts are true for
      expires: '2027-02-08',
      sources: [                        // at least 1 tier-A, or 2 independent tier-B
        { name: 'ECB', url: 'https://...', date: '2026-12-18', tier: 'A' },
        { name: 'NOS', url: 'https://...', date: '2026-12-18', tier: 'B' },
      ],
      ask: [ { kind: 'best', ... } ],   // 1 or 2 tap questions, ids '#r<n>' in the pack
    },
  ],
};
```

**Expiry rule.** Default six weeks after `asOf`. A number that is replaced on a known date (a monthly inflation figure, a rate decision) expires on the next release date. Nothing lives longer than twelve weeks. The app hides an item from the day after `expires` (by `app.today()`), even if a new pack has not arrived.

**Questions.** Only on what happened and on the lasting mechanism ("De ECB verlaagt de rente. Wat verwacht je dan bij spaarrentes?"). Never on a forecast as fact, never with an opinion as the right answer. Playful forms use the existing kinds: "hoger of lager" is a `best` with two options, "welk land" a `best` with four. A map-pin kind comes later (D6).

### 3.4 Pack validator (`src/content/courses/validatenow.js`, run by `validate.js`)

Fails on: a missing nl or en string; word counts outside the limits; `module` or `topic` that does not exist; `asOf` after `published`, or more than 21 days before it; `expires` after `published` plus 12 weeks, or before `published`; a source without an https URL, a date, or a tier; a source dated after `asOf`; fewer than one tier-A or two tier-B sources; `contested: true` without 2 to 4 views; a question that is not a tap kind (except a gap of one word); fewer than 8 or more than 12 items; fewer than four modules covered; a pack in `index.js` that is not in `SHELL`. An expired pack still in the index is a warning (ruling of 23 Dec): the app hides it, and it must not hold up another push.

### 3.5 How it appears in the app

- **On the map**: "Wereld nu" is its own zone with one place. It shows "nieuw" when a pack is unread.
- **On the World home**: a card "Wereld nu: 9 items, tot 22 feb", above the next step when a pack is new.
- **The pack screen** is the lesson reel (16 Dec): each item is one card (part) with title, text, the views when contested, the source line ("Bron: CBS, 12 dec 2026"), and a fold "Waarom het ertoe doet" with the `why` and a link to the lasting lesson. Then its one or two questions. XP per item as for a micro part.
- **Progress**: a pack is stored as a lesson record in `courses.world.lessons['world.now.d20261228']`, with its done parts. The record stays after expiry (history); the pack screen does not.
- **Review pile (D5)**: "Wereld nu" questions do **not** enter the spaced review. Their intervals (up to 120 days) outlive the news. What lasts is the topic: finishing an item offers the linked lesson. No medal, no title and no bank for `world.now`; it does not count toward the module or subject standing.
- **Offline**: the index and the live packs are precached in `SHELL`. For these files the service worker asks the network first (3 seconds, then the kept copy), so a corrected or withdrawn item is right at the next look (review of 23 Dec).
- **Feedback**: the existing unclear tap ("Snap ik niet") on an item is read in the help-ladder report; an item Merijn flags is checked in the next pack session and corrected or withdrawn by a push.

**If D5 = b:** pack questions go into the pile with `subject: 'world'`, and `dueCourseQuestions` and `dueCount` must skip boxes whose pack is not in the live index (an expired box must not count as due). Sync never deletes, so the filter, not a cleanup, is what keeps them out.

## 4. Tone, neutrality and sources

### 4.1 Tone

The colleague at the coffee machine (clarity standard rule 8), curious and light. Playful in form (short items, comparisons, a surprising fact with its why), serious in substance. No irony about people, countries or parties.

### 4.2 Neutrality rules (lessons and packs; the reviewer checks each)

1. **Describe, attribute, do not judge.** "De oppositie noemt het plan onbetaalbaar", never "het plan is onbetaalbaar". No loaded adjectives (radicaal, extreem, gematigd, populistisch) in the app's own voice; such words appear only in a quote with its speaker.
2. **Several views on anything contested**, each in its strongest form and in its holders' own terms, with who holds it. Two at least, four at most. Equal length roughly; no "but" that lets the last view win.
3. **Facts versus claims.** A number from an official statistic is a fact with its source and date. A casualty figure, a cost estimate or a poll is given as a range or with who says it ("volgens het ministerie van ... ; volgens de VN ...").
4. **No right answer that is an opinion.** A question asks what happened, who decided, how a mechanism works, or which view a given group holds.
5. **Same standard for every side.** A writer checks: would the item read the same if the parties or countries were swapped?
6. **No people in lasting lessons.** Lasting lessons name roles and institutions; current office holders, parties' poll numbers and current conflicts belong in "Wereld nu", where they expire.
7. **Proportion.** A pack spreads over modules and regions; at most three items on one country or one conflict.
8. **Elections and wars** get the opus review and are limited to what is confirmed by a tier-A or two tier-B sources.

### 4.3 Source standard

| Tier | What | Use |
|---|---|---|
| A | Primary and official: CBS, Eurostat, DNB, ECB, CPB, IMF, World Bank, KNMI, IPCC, official election results, government and EU publications, a company's own annual report or press release | Every number where a tier-A source exists |
| B | Quality news with a corrections policy: NOS, Reuters, AP, BBC, FT, NRC, de Volkskrant, Het Financieele Dagblad, The Economist | Events; two independent ones when no tier-A exists |
| C | Think tanks, NGOs, interest groups, research institutes with a known position | Only as "volgens <naam>, <wat ze zijn>", for a view, never as the only source of a fact |
| Not used | Social media posts, unsourced blogs, opinion pieces as fact, AI output, Wikipedia as the end source (it may lead to the source) | |

Sources are written in our own words; at most a short quote with its speaker. Each source carries the date it was published. Lasting lessons cite their sources in the writer brief and the review; packs carry them in the item.

## 5. What the app needs

A subject is spread over several files (perf design 2.1). For `world`:

| File | Change |
|---|---|
| `src/content/courses/index.js` | `SUBJECTS` and `TRACKS.world = ['planet', 'society', 'now']`; six `MODULES` entries (five `coming: true` until written, `world.now` with `kind: 'feed'`); three `FIELDS` without films; `loadNowIndex()` and `loadNowPack(id)` |
| `src/content/courses/world/` | `money.nl.js`, `money.en.js` (pilot), later the other modules; `now/index.js` and the packs |
| `src/content/courses/maps/world.js`, `maps/index.js` | a map with three zones, built from `layout.js` like `speak.js`; `MAPS.world` |
| `openers.world.js`, `introtext.js` | level openers per topic; a text intro per module |
| `banklist.js`, `banks/world.*` | a bank per lasting module as it is written; none for `world.now` |
| `validate.js`, new `validatenow.js` | world follows the Engineering calculation cap (at most 2 per bank) and no pushback requirement; `kind: 'feed'` modules are exempt from four levels and banks; the pack checks of 3.4; `checkBy` report |
| `src/core/storage.js` | `courses.world` in `defaultState`; `cleanTitles`, `ui.subject` and `ui.planDraft` whitelists |
| `src/core/flair.js` | `SUBJECTS_TITLED` gets `world`; `world.now` never counts toward a title |
| `src/core/today.js` | `SUBJECTS` gets `world`: a card on the start screen |
| `src/core/badges.js` | the banked-medal badge (line 127, `['eng', 'pm']`): add `world` once a world module has a bank |
| `src/ui/subjectbar.js` | a tab `['world', 'globe']`; label "Wereld" / "World" |
| `src/ui/home.js`, `flairui.js`, `welcome.js`, `tour.js`, `src/i18n.js` | the "Wereld nu" card on the world home; subject strings |
| new `src/ui/nowpack.js` | the pack screen on top of the reel |
| `sw.js` | `SHELL` (module files, map, openers, banks, now index and packs), `CACHE` once per push |

Reused unchanged: lesson progress, micro parts and XP (`course.js`), the reel, whys and "Snap ik niet", question kinds and quiz, the bank and practice-test machinery, medals and titles, review boxes (they carry `subject`), sync (it merges per key, so `courses.world` needs no new rule), `loadModule` (folder = subject).

**Simpler alternative for the builder:** the subject list sits in at least eight places. Before adding a third content subject, put one `ALL_SUBJECTS` list in `index.js` and import it in `storage.js`, `flair.js`, `today.js` and `subjectbar.js`. Whichever of World and Prestatiemanagement is built second then adds one entry. This is a refactor of shared code: test first, opus review.

**Tabs.** Today three tabs. With World it is four, with Prestatiemanagement too it is five. The perf design pins four tabs at 390 px; five need their own check (icon only below a width, or a "meer" tab). That is UI work Merijn has not judged yet, so World does not open before he has seen it (D8).

Tests to write first:

1. `tests/worldsubject.test.js`: `load()` keeps `courses.world`; `cleanTitles` keeps a world title; `ui.subject` accepts `world`; `subjectOf` and `moduleOf` on `world.now.d20261228#r2` give `world` and `world.now`; `world.now` earns no medal and does not count in `lessonTotal` of the subject.
2. `tests/world-oldclient.test.js`: the frozen old client drops `courses.world` on its own reload and the cloud keeps it (the `speak-oldclient` pattern).
3. `tests/nowpack.test.js`: the pack validator on good and bad fixtures (every rule of 3.4); an item past `expires` is hidden; a pack past `expires` is not offered; the live index and `SHELL` agree.
4. Map: `checkMap` passes for `maps/world.js`; every world module is a place.
5. UI: the world home renders with and without a live pack; the pack screen works offline.

## 6. Risks and how the design limits them

1. **Factual errors.** A wrong number in a news item undermines trust in everything. Limits: facts only from sources fetched in the session, never from memory; tier-A for numbers; a fresh reviewer who opens every URL; drop rather than soften; the unclear tap as Merijn's report line and a correction by the next push.
2. **Staleness.** News goes out of date, and so do lasting facts. Limits: item expiry (six weeks default, twelve at most) enforced by the app's date, not by a pack arriving; lasting lessons without people or current numbers; `checkBy` on volatile lasting facts.
3. **Bias.** In topic choice as much as in wording. Limits: the neutrality rules, the swap test, several views in their holders' terms, at most three items on one country or conflict, opus review for elections and wars.
4. **The scheduled job fails or stops.** Then the last pack expires and "Wereld nu" goes quiet; it shows "volgende pack komt eraan" and nothing breaks. The lasting modules are unaffected.
5. **Cost.** One writer and one reviewer run every two weeks, about 2 runs and modest tokens each. Packs stay at 8 to 10 items.
6. **The subject sprawls.** 80 lessons is a lot. Limits: one pilot module, Merijn looks, then the rest in his order; `coming` places show the whole road.
7. **Two new subjects at once.** World and Prestatiemanagement touch the same files. Limits: the `ALL_SUBJECTS` refactor, and one subject's plumbing merged before the other starts (D8).
8. **Copyright.** Packs are written in our own words with a link; quotes are short and attributed.

## 7. Beslissingen voor Merijn (meerkeuze)

Antwoord per letter. De aanbevolen optie staat steeds eerst.

1. **Naam van het vak**
   a. De Wereld / The World, tab "Wereld" / "World" (aanbevolen)
   b. Wereldkennis / World knowledge
   c. Hoe de wereld werkt / How the world works

2. **Modules in de eerste versie**
   a. Vijf: Hoe dingen werken, Aarde en kaart, Geld en economie, Macht en politiek, Bedrijven en markten (80 lessen); geschiedenis ("Hoe we hier kwamen") later als zesde (aanbevolen)
   b. Zes, met geschiedenis er meteen bij (96 lessen)
   c. Drie, het dichtst bij je werk: Geld, Macht, Bedrijven (48 lessen)

3. **Pilotmodule**
   a. Geld en economie: veel gespreksstof, sterke bronnen, minst omstreden (aanbevolen)
   b. Aarde en kaart: het speelst, vraagt eerder om een kaartvraag
   c. Macht en politiek: het spannendst, het grootste risico op een scheve toon

4. **Hoe een "Wereld nu"-pack ontstaat**
   a. Een geplande sessie om de twee weken, 8 tot 10 items, met schrijver, feitencheck en validator; ik zet die pas aan na jouw "go" (aanbevolen)
   b. Elke week, 8 tot 12 items (dubbele kosten, sneller verouderd werk)
   c. Alleen als jij erom vraagt, geen vaste planning

5. **"Wereld nu" en de herhaling**
   a. Niet in de herhaalstapel: een pack verloopt, het blijvende onderwerp wordt aangeboden en dat gaat wel in herhaling (aanbevolen)
   b. Wel in de herhaalstapel tot het item verloopt
   c. Alleen lezen, zonder vragen

6. **Speelse vormen**
   a. Eerst met de bestaande tikvragen ("hoger of lager", "welk land"); een echte kaartprikvraag na de pilot, met een eigen ontwerp (aanbevolen)
   b. De kaartprikvraag meteen in de pilot
   c. Geen aparte speelse vormen

7. **Wie keurt een pack goed**
   a. Een reviewagent controleert elke bron en elk getal, de validator moet slagen, daarna push ik; jij kunt een item melden met "Snap ik niet" en het wordt de volgende keer verbeterd of ingetrokken (aanbevolen)
   b. Jij keurt elk pack eerst zelf, daarna pas live (trager, de items zijn dan ouder)
   c. Alleen de validator, geen reviewagent

8. **Volgorde ten opzichte van Prestatiemanagement en de tabbalk**
   a. Eerst één gedeelde vaklijst in de code (`ALL_SUBJECTS`), dan het vak dat jij als eerste beslist; De Wereld gaat pas open als jij de tabbalk met vier of vijf vakken hebt gezien (aanbevolen)
   b. De Wereld eerst bouwen en meteen openzetten, Prestatiemanagement past zich later aan
   c. Wachten tot Prestatiemanagement helemaal staat

9. **Rekenen in dit vak**
   a. Zoals Engineering: hooguit twee eenvoudige rekenvragen per oefentoets, getallen vooral vergelijken en lezen (aanbevolen)
   b. Zoals Projecten: eenvoudige sommen overal toegestaan

### Merijn's answers (23 Dec 2026)

D1 b: Wereldkennis / World knowledge. D2 b: six modules, history from the start (96 lessons). D3 a: pilot Money and the economy. D4 b: a "Wereld nu" pack every week, 8 to 12 items; how it is made is ours to choose ("We can also do that with an AI call if that's better. But I leave that up to you"). D5 a: not in the review pile. D6 a: tap questions first, a map question later. D7 a: a review agent checks every source, then we publish. D8: he was asked anew when to build; his answer: as soon as the card stacks are live, before Speaking continues. D9 b: simple sums allowed everywhere, as in Projecten.

Ruling on D4: a scheduled session every week writes and checks the pack, not an AI call from the app. Every number is checked against its source before he sees it, it works offline, it needs no key, and it costs the app nothing. An AI call in the app would show unchecked news. The scheduled task is made when the pack mechanism and the first pack are approved.

## 8. Build order once Merijn decides

| Step | What | Who | Opus review |
|---|---|---|---|
| 0 | Merijn answers D1 to D9; the answers go into this file and the live plan | integrator | no |
| 1 | Tests first (section 5), then `ALL_SUBJECTS` and the subject plumbing with all modules `coming`; nothing shows until D8 allows | `sonnet` | **yes** (storage, titles, shared code) |
| 2 | Map, fields, intro texts, empty openers file; painting prompts for the header and the "Wereld nu" card sent to Merijn | `sonnet` | no |
| 3 | Pilot module (D3), topic by topic: writer and review per topic, then its bank and review | `sonnet` | first topic (first of a new subject) |
| 4 | Merijn opens the pilot on his phone | Merijn | no |
| 5 | "Wereld nu" mechanism: index and pack loader, `validatenow.js` with fixtures, the pack screen on the reel, the home card, expiry by date | `sonnet` | **yes** (state and the due filter if D5 = b) |
| 6 | First pack in a normal session: writer, fact check, validator, push. Merijn reads it | `sonnet` writer, `opus` fact check | yes (first pack) |
| 7 | After Merijn's go: the scheduled task every two weeks (D4) | integrator | no |
| 8 | The other modules in Merijn's order, each with its bank | `sonnet` | only where shared code is touched |
| 9 | Final review of the branch | `opus` | yes |

Size: 80 lessons in 20 topics, about 20 writer and 20 review runs, plus 5 banks with reviews, plus two runs per pack.
