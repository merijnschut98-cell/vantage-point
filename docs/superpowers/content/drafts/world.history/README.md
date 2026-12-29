# world.history: the drafts are frozen (wired on 29 December 2026)

The module is in the app. The source is now `src/content/courses/world/history.{nl,en}.js` and the `world.history/*` entries of `src/content/courses/openers.world.js`. The lesson and opener files in this folder are no longer edited and never copied over the app files again. The topic READMEs keep the sources and the dated figures.

Module `checkBy` in `index.js`: 2027-04-01, the earliest date of the topic READMEs (trade between America and China, `whoended`). Later dates: 2027-05-01 (`wars`), 2027-06-30 (collaboration archive, `debates`), 2027-07-01 (NATO members, `nineties`), 2027-07-15 (energy figures, `count`), 2027-08-01 (`reckoning`, lawsuits on Srebrenica).

Text changed at wiring, on top of the drafts, because a check asked for it: see the list below. No model cards, pictures or paintings yet; the painting prompts are in `docs/superpowers/content/briefs/world-paintings.md`.

- Three select-all questions (`weimar`, `debates`, `analogy`, practice 2): options in another order, no word changed.
- `nineties`: the term "Genocide" left the term list, because `analogy` already has it.
- Level openers: the opening or closing words of `accel` 2, 3 and 4, `coldwar` 2 and 4 and, in Power and politics, `eu` 3 were reworded, because too many openers began or ended alike. The openers with a year (`empire` 2, `wars` 3, `coldwar` 3) are unchanged; `tests/openers.test.js` now accepts those four years for this module.
- Lint findings answered with a `lintOk` of their own reason; no question changed.
- Terms left out of the term lists, because they do not stand in the lesson's text as written (or their pair in the other language does not). Dutch: Loont, Deeltaak, Leerplicht (`factory`); Kolonie, Overheersing (`whyeurope`); Cumulatieve uitstoot, Per persoon (`count`); Staatstoezicht (`ending`); Structureel geweld, Herstelbetaling (`reckoning`); Instituties, Correlatie (`legacy`, where "Deling van Brits-Indië" is now the term "Deling", in English "Partition"); Bezetting, Capituleren (`twowars`); Onderduiken (`debates`). English: the pairs of these.

## Sources for the review of the model cards (29 December 2026)

Opened on that date, unless a line says otherwise.

- Wages and energy (Allen), pay in London, Mokyr, Landes, Pomeranz: https://books.core-econ.org/the-economy/v1/book/text/02.html
- Fressoz and Tooze: https://www.lrb.co.uk/the-paper/v47/n01/adam-tooze/trouble-transitioning. Smil: his April 2020 text (PDF): "a gradual, prolonged affair".
- Albouy, abstract (36 of 64 countries): https://www.aeaweb.org/articles?id=10.1257/aer.102.6.3059. The reply (almost 60 percent of the data): only its abstract, in search results for https://www.nber.org/papers/w16966.
- The end of the Cold War: Bush, 28 January 1992, https://millercenter.org/the-presidency/presidential-speeches/january-28-1992-state-union-address; CFR Education; Gorbachev 2014 (rbth.com). Wałęsa 2009 only through a repost in search results; Gehler not reopened.
- 1930 to 1933: https://encyclopedia.ushmm.org/content/en/article/the-nazi-rise-to-power
- 1990: the treaty of 12 September 1990 (Wikisource), the National Security Archive briefing book, https://www.baks.bund.de/en/node/1569 (Adomeit), NATO's page on Russian claims. The speech of 2007 could not be reopened.
- 1914: the bpb article by Annika Mombauer (Fischer, Clark, Krumeich, "slid", article 231). Neutrality and Indonesia: the Canon van Nederland pages.
- Berlin Wall, two Germanies, Peace of Münster: Wikipedia. The act of 1581, and Soviet pilots in Korea (why the card says "no open war"): search results only.

Removed in this review: `ending.wave` (a list of years that hid a war) and `analogy.know` (a diagram about the Holocaust).
