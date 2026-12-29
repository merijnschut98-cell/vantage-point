# world.history: the drafts are frozen (wired on 29 December 2026)

The module is in the app. The source is now `src/content/courses/world/history.{nl,en}.js` and the `world.history/*` entries of `src/content/courses/openers.world.js`. The lesson and opener files in this folder are no longer edited and never copied over the app files again. The topic READMEs keep the sources and the dated figures.

Module `checkBy` in `index.js`: 2027-04-01, the earliest date of the topic READMEs (trade between America and China, `whoended`). Later dates: 2027-05-01 (`wars`), 2027-06-30 (collaboration archive, `debates`), 2027-07-01 (NATO members, `nineties`), 2027-07-15 (energy figures, `count`), 2027-08-01 (`reckoning`, lawsuits on Srebrenica).

Text changed at wiring, on top of the drafts, because a check asked for it: see the list below. No model cards, pictures or paintings yet; the painting prompts are in `docs/superpowers/content/briefs/world-paintings.md`.

- Three select-all questions (`weimar`, `debates`, `analogy`, practice 2): options in another order, no word changed.
- `nineties`: the term "Genocide" left the term list, because `analogy` already has it.
- Level openers: the opening or closing words of `accel` 2, 3 and 4, `coldwar` 2 and 4 and, in Power and politics, `eu` 3 were reworded, because too many openers began or ended alike. The openers with a year (`empire` 2, `wars` 3, `coldwar` 3) are unchanged; `tests/openers.test.js` now accepts those four years for this module.
- Lint findings answered with a `lintOk` of their own reason; no question changed.
- Terms left out of the term lists, because they do not stand in the lesson's text as written (or their pair in the other language does not). Dutch: Loont, Deeltaak, Leerplicht (`factory`); Kolonie, Overheersing (`whyeurope`); Cumulatieve uitstoot, Per persoon (`count`); Staatstoezicht (`ending`); Structureel geweld, Herstelbetaling (`reckoning`); Instituties, Correlatie (`legacy`, where "Deling van Brits-Indië" is now the term "Deling", in English "Partition"); Bezetting, Capituleren (`twowars`); Onderduiken (`debates`). English: the pairs of these.
