# Review: the funnel plot (`type: 'funnel'`), commits 6e9f0763a^..9247c52f7

**Verdict: approved with fixes.** The limits are right, the old charts are unchanged and nothing from the data is parsed as markup. Four small changes to the checks and the chart in words belong in before it goes live. The lesson entry is approved in the form below.

## Findings

| # | Severity | Finding | Fix |
|---|---|---|---|
| 1 | Important | The ring "outside the limits" is not compared with the limits. `at: [7]` passes every check, and the lesson then points at a healthy site. | When there is a ring, the rings together are exactly the sites outside. No ring stays allowed, for a question. |
| 2 | Medium | A site one order outside is drawn on the line (306 of 400: 76.5% against 76.75%, under one pixel), and "a dot on a line is inside". The learner reads the wrong verdict. | The check refuses a site outside by less than the radius of a dot (3% of the axis). |
| 3 | Low | Two sites with the same count and size draw as one dot, so twelve sites look like eleven. | The check refuses them. |
| 4 | Low | The fold says "one dot per case / één stip per geval", but a dot is a site, and an order is the case. All of it is one paragraph. | The phrase goes; the series name already says "vestiging". Three paragraphs: axes, sites, lines and ring. |
| 5 | Low | A list far longer than 40 sites is reported and still computed; with sizes of 100,000 the validator hangs. | Stop before computing. |
| 6 | Low (content) | The title "Sites on time / Vestigingen op tijd" is wrong: the orders are on time. It is also the only name the upward axis has. | "Orders on time, per site / Orders op tijd, per vestiging". |
| 7 | Low (content) | The README text does not say how wide the limits are, and with one sentence more the block passes the 90-word maximum. | Text shortened, sentence added, exactly 90 words in both languages. |

Not changed: near-identical dots (same size, one order apart) may still overlap; the fold lists every site. For sizes above about 1,000 the fold's one decimal can show a rate equal to its limit; this lesson stops at 400.

## The seven doubts

1. **Straight lines:** never the wrong side. Every site has its own point on both lines, so the line is exact where there is a dot; between sites it is only a guide. The one real problem is a dot that touches the line from outside (finding 2).
2. **Outlier in the average:** honest. Without that site the average is 86.8% instead of 85.0%, and all twelve verdicts stay the same. The lesson needs one sentence on the width: "door toeval alleen valt een vestiging er bijna nooit buiten" / "by chance alone a site almost never falls outside". No 0.1 percent in the lesson.
3. **Ring not checked:** must be checked (finding 1).
4. **Identical sites:** refuse them in the check (finding 3); no stacking or shifting.
5. **Text alternative:** reword and split into three paragraphs (finding 4).
6. **Cost:** no change. The lesson's chart takes under 1 ms to check and under 1 ms to draw with its text. The worst case allowed (40 sites of about 100,000) takes about 0.2 s to draw on this machine.
7. **Limits off the axis are an error:** right, keep it. Otherwise the line leaves the drawing or a limit is hidden.

## What was checked

- **Limits:** recalculated with whole numbers in Python (own script). All twelve sites match the README table. 1,656 further cases (sizes 1 to 3,000, rates from 0 to 1) match `binomialLimits`, 0 differences.
- **The marked site:** `at` counts from 1. Number 8 is 122 of 180, 67.8%, below its limit of 76.1% (137 of 180). It is the only site outside.
- **Existing charts:** 59 charts (the samples, the live picture files and the `perf.variation` drafts) in two languages: drawing data, words, errors and values are identical before and after, also with the fixes. The only CSS change is a new class that only the funnel uses.
- **Broken data:** 60,000 random corruptions of the sample. None made the check throw; the 3,552 that passed it all drew without NaN or missing values.
- **Markup:** labels with `<` or `>` are refused, and drawing uses `createElementNS`, `setAttribute` and `textContent`. No `innerHTML`.
- **At 320 px, light and dark:** the message reads at once. The funnel shape is clear, the ringed dot is well below the line, and nothing overlaps.
- **With the fixes, in a scratch copy:** chart and picture tests 177 passed, 0 failed, 1 skipped. `e2e/chart.mjs` run once: all eight combinations ok. Picture checks of the lesson: no errors. The full suite was not run again.

## Fixes (on 9247c52f7)

```diff
diff --git a/docs/superpowers/specs/2026-12-22-chart-component-design.md b/docs/superpowers/specs/2026-12-22-chart-component-design.md
index 99cf578..5add972 100644
--- a/docs/superpowers/specs/2026-12-22-chart-component-design.md
+++ b/docs/superpowers/specs/2026-12-22-chart-component-design.md
@@ -132,6 +132,6 @@ The plan was followed step by step in a throw-away copy of the repo at v764; not
 
 ## 10. The funnel plot (`type: 'funnel'`)
 
-Sites of different size on one rate. One series: `values` are the counts on the rate (18 on time), `of` the size of each site (of 20 orders); 2 to 40 sites, sizes 1 to 100000, at least two different. `axis` is the rate as a percentage (0 to 100, it may start above 0), `x` is the size axis: `min`, `max`, `step` (whole numbers) and a `title`. `refs` are one `average` and one `limit`, with a label and no `at`. `marks` ring sites, as in other charts; the data says which. No panels, not small.
+Sites of different size on one rate. One series: `values` are the counts on the rate (18 on time), `of` the size of each site (of 20 orders); 2 to 40 sites, sizes 1 to 100000, at least two different. `axis` is the rate as a percentage (0 to 100, it may start above 0), `x` is the size axis: `min`, `max`, `step` (whole numbers) and a `title`. `refs` are one `average` and one `limit`, with a label and no `at`. `marks` ring sites: when there is a ring, the rings together are exactly the sites outside their limits, and the check compares them; without rings a question can ask which site is outside. Two sites with the same count and size are refused (they draw as one dot), and so is a site outside whose dot touches the limit line. No panels, not small.
 
-Computed, never given: the overall rate (all counts over all sizes) and, for each size, the exact binomial limits around it, 0.1 percent on each side (`binomialLimits`). A count is inside when both tails from it are more than 0.1 percent, so a dot on a line is inside. The limit lines run straight between the limits of the sizes that have a site. In words every site has its counts, rate and limits. A dot is a circle, the average dashed, the limits dotted and the mark a ring, so nothing rests on colour.
+Computed, never given: the overall rate (all counts over all sizes) and, for each size, the exact binomial limits around it, 0.1 percent on each side (`binomialLimits`). A count is inside when both tails from it are more than 0.1 percent, so a dot on a line is inside. The limit lines run straight between the limits of the sizes that have a site; the exact limits move in steps, so between two sites the line is only a guide, and at every site it is exact. In words, in three paragraphs (axes, sites, lines and rings), every site has its counts, rate and limits. A dot is a circle, the average dashed, the limits dotted and the mark a ring, so nothing rests on colour.
diff --git a/src/core/chart.js b/src/core/chart.js
index 147f932..73c54d9 100644
--- a/src/core/chart.js
+++ b/src/core/chart.js
@@ -10,6 +10,7 @@ export const ROLES = ['average', 'limit', 'target', 'action'];
 const PANEL_FIELDS = ['type', 'x', 'axis', 'cut', 'decimals', 'series', 'refs', 'marks'];
 const POINTS = { line: [1, 24], bars: [1, 6], columns: [1, 6], dots: [1, 40], funnel: [2, 40] };
 const LARGEST_SITE = 100000; // the limits are summed term by term
+const NEAR_LIMIT = 0.03; // of the rate axis: the radius of a funnel's dot (4 of 132)
 
 const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
 const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
@@ -275,19 +276,28 @@ export function checkChart(pic, at, errs) {
     const steps = (x.max - x.min) / x.step;
     if (![x.min, x.max, x.step].every(Number.isInteger) || x.min < 0 || x.step < 1 || !whole(steps) || steps < 1.5 || steps > 5.5) { e('x needs 2 to 5 whole steps of whole numbers, from 0 up'); return; }
     if ((Math.round(steps) + 1) * (String(x.max).length + 1) > 32) e('x numbers do not fit next to each other; use fewer steps');
-    if (!sized) return;
+    if (!sized || s.of.length > POINTS.funnel[1]) return; // a list that is far too long is reported, not computed
     s.of.forEach((n, i) => { if (n < x.min || n > x.max) e(`series 1 size ${i + 1} is not on the x axis`); });
-    funnelOf(p).sites.forEach((c, i) => {
+    const { sites } = funnelOf(p), seen = new Map(), outside = [];
+    sites.forEach((c, i) => {
+      const dot = `${c.k} of ${c.n}`, beyond = Math.max(c.lo - c.rate, c.rate - c.hi);
+      if (seen.has(dot)) e(`sites ${seen.get(dot)} and ${i + 1} are both ${dot} and draw as one dot; change a count`);
+      else seen.set(dot, i + 1);
+      if (beyond > 0) outside.push(i + 1);
+      if (beyond > 0 && beyond < NEAR_LIMIT * (p.axis.max - p.axis.min)) e(`site ${i + 1} (${dot}) is outside but its dot touches the limit line, which reads as inside; change its count`);
       if (!onAxis(c.rate)) e(`site ${i + 1} (${pc(c.rate, 'en')}) is off the axis`);
       if (!onAxis(c.lo) || !onAxis(c.hi)) e(`the limits of size ${c.n} run off the axis (${pc(c.lo, 'en')} to ${pc(c.hi, 'en')})`);
     });
+    // A ring says "outside", so the rings together are the sites that are. No ring at all is fine: a question may ask.
+    const ringed = (Array.isArray(p.marks) ? p.marks : []).flatMap((m) => (isObj(m) && Array.isArray(m.at) ? m.at : []));
+    if (ringed.length && [...ringed].sort((a, b) => a - b).join() !== outside.join()) e(`marks must ring exactly the sites outside their limits (${outside.join(', ') || 'none'})`);
   }
 }
 
 // The whole chart as plain sentences: every value, the looks and the range of every axis, and no judgement.
 export function chartText(t, pic, lang) {
   const many = !!pic.panels;
-  return [...(many ? [`${pic.title[lang]}.`] : []), ...panelsOf(pic).map((p, i) => {
+  return [...(many ? [`${pic.title[lang]}.`] : []), ...panelsOf(pic).flatMap((p, i) => {
     const sg = isSigned(p);
     const v = (x) => fmtValue(p, x, lang, sg);
     const unit = p.axis.unit ? ` (${p.axis.unit[lang]})` : '';
@@ -308,17 +318,16 @@ export function chartText(t, pic, lang) {
 }
 
 // A funnel in words: for every site its counts, its rate and the limits of its size. Which one is outside is read
-// from those numbers, as in the drawing.
+// from those numbers, as in the drawing. Three paragraphs: the axes, the sites, the lines and rings.
 function funnelText(t, p, lang, name, unit) {
   const f = funnelOf(p), s = p.series[0];
   const site = (c) => t('chartSite', c.k, c.n, pc(c.rate, lang));
   return [
-    `${name}: ${t('chartType_funnel')}. ${t('chartAxis', fmtValue(p, p.axis.min, lang), fmtValue(p, p.axis.max, lang))}${unit}.`,
-    t('chartAcross', p.x.title[lang], String(p.x.min), String(p.x.max)),
+    `${name}: ${t('chartType_funnel')}. ${t('chartAxis', fmtValue(p, p.axis.min, lang), fmtValue(p, p.axis.max, lang))}${unit}. ${t('chartAcross', p.x.title[lang], String(p.x.min), String(p.x.max))}`,
     `${s.label[lang]} (${t(`chartLook_${s.look}`)}): ${f.sites.map((c) => `${site(c)} ${t('chartLimits', pc(c.lo, lang), pc(c.hi, lang))}`).join('; ')}.`,
-    ...p.refs.map((r) => `${t('chartLineAt')} ${r.label[lang]}: ${r.role === 'average' ? `${pc(f.rate, lang)} ${t('chartOfAll', f.on, f.all)}` : t('chartPerSite')}.`),
-    ...(p.marks || []).map((m) => `${t('chartMarked')} ${m.label[lang]}: ${m.at.map((k) => site(f.sites[k - 1])).join('; ')}.`),
-  ].join(' ');
+    [...p.refs.map((r) => `${t('chartLineAt')} ${r.label[lang]}: ${r.role === 'average' ? `${pc(f.rate, lang)} ${t('chartOfAll', f.on, f.all)}` : t('chartPerSite')}.`),
+    ...(p.marks || []).map((m) => `${t('chartMarked')} ${m.label[lang]}: ${m.at.map((k) => site(f.sites[k - 1])).join('; ')}.`)].join(' '),
+  ];
 }
 
 // ---- Charts in questions: a question names its chart by id, `chart: '<moduleId>.<name>'` ----
diff --git a/src/i18n.js b/src/i18n.js
index a4c6f49..a25a443 100644
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -266,7 +266,7 @@ const STRINGS = {
     preHint: 'Guess, even if you don’t know. Guessing first makes the lesson stick.', preGuessed: (o) => `Your guess: ${o}. Keep it in mind while you read.`,
     whyLabel: 'Why does it work this way?', helpUnclear: "I don't get it", helpSimplerLabel: 'Put more simply', helpNoSimpler: 'There is no simpler explanation for this part yet.', helpMeanwhile: 'Tip: tap an underlined word for its explanation.', quizNext: 'Next', quizBack: 'Previous question', lessonBack: 'Back', guessTitle: 'Your guesses at the start', guessYours: (v) => `You guessed: ${v}`, stepGoTo: (s) => `Back to ${s}`, quizAgain: 'Again', quizReview: 'How it went', quizClean: 'All correct', quizYours: (v) => `Your answer: ${v}`,
     quizRetry: (n) => `Try the ${n === 1 ? 'miss' : `${n} misses`} again`, quizFinish: 'Finish', numericPh: 'Your answer',
-    chartNumbers: 'The numbers in this chart', chartInQuestion: 'Chart for this question. The numbers follow as text.', chartAgain: 'See the chart again', chartType_line: 'line chart', chartType_bars: 'bar chart', chartType_columns: 'column chart', chartType_dots: 'dot chart, one dot per case', chartType_funnel: 'funnel plot, one dot per case',
+    chartNumbers: 'The numbers in this chart', chartInQuestion: 'Chart for this question. The numbers follow as text.', chartAgain: 'See the chart again', chartType_line: 'line chart', chartType_bars: 'bar chart', chartType_columns: 'column chart', chartType_dots: 'dot chart, one dot per case', chartType_funnel: 'funnel plot',
     chartAcross: (title, a, b) => `To the right: ${title}, from ${a} to ${b}.`, chartSite: (k, n, rate) => `${k} of ${n} is ${rate}`, chartLimits: (a, b) => `(limits ${a} to ${b})`, chartOfAll: (k, n) => `(${k} of ${n})`, chartPerSite: 'at every dot above',
     chartLook_solid: 'filled', chartLook_outline: 'outlined', chartLook_hatched: 'dashed or hatched', chartLook_light: 'faint',
     chartAxis: (a, b) => `Axis from ${a} to ${b}`, chartLineAt: 'Line', chartMarked: 'Marked', chartNoValue: 'no value', chartFromTo: (a, b) => `${a} to ${b}`, chartAfter: (a) => `after ${a}`,
@@ -964,7 +964,7 @@ const STRINGS = {
     preHint: 'Gok, ook als je het niet weet. Eerst gokken laat de les beter blijven hangen.', preGuessed: (o) => `Jouw gok: ${o}. Hou hem in je hoofd terwijl je leest.`,
     whyLabel: 'Waarom werkt het zo?', helpUnclear: 'Snap ik niet', helpSimplerLabel: 'Eenvoudiger gezegd', helpNoSimpler: 'Voor dit stuk is nog geen eenvoudiger uitleg.', helpMeanwhile: 'Tip: tik op een onderstreept woord voor de uitleg.', quizNext: 'Verder', quizBack: 'Vorige vraag', lessonBack: 'Terug', guessTitle: 'Je gokken aan het begin', guessYours: (v) => `Jij gokte: ${v}`, stepGoTo: (s) => `Terug naar ${s}`, quizAgain: 'Nog een keer', quizReview: 'Hoe het ging', quizClean: 'Alles goed', quizYours: (v) => `Jouw antwoord: ${v}`,
     quizRetry: (n) => `${n === 1 ? 'De fout' : `De ${n} fouten`} opnieuw`, quizFinish: 'Afronden', numericPh: 'Jouw antwoord',
-    chartNumbers: 'De cijfers in deze grafiek', chartInQuestion: 'Grafiek bij deze vraag. De cijfers volgen als tekst.', chartAgain: 'Bekijk de grafiek nog eens', chartType_line: 'lijngrafiek', chartType_bars: 'staafgrafiek', chartType_columns: 'kolomgrafiek', chartType_dots: 'stippengrafiek, één stip per geval', chartType_funnel: 'trechterplot, één stip per geval',
+    chartNumbers: 'De cijfers in deze grafiek', chartInQuestion: 'Grafiek bij deze vraag. De cijfers volgen als tekst.', chartAgain: 'Bekijk de grafiek nog eens', chartType_line: 'lijngrafiek', chartType_bars: 'staafgrafiek', chartType_columns: 'kolomgrafiek', chartType_dots: 'stippengrafiek, één stip per geval', chartType_funnel: 'trechterplot',
     chartAcross: (title, a, b) => `Naar rechts: ${title}, van ${a} tot ${b}.`, chartSite: (k, n, rate) => `${k} van ${n} is ${rate}`, chartLimits: (a, b) => `(grenzen ${a} tot ${b})`, chartOfAll: (k, n) => `(${k} van ${n})`, chartPerSite: 'bij elke stip hierboven',
     chartLook_solid: 'gevuld', chartLook_outline: 'omlijnd', chartLook_hatched: 'gestreept of gearceerd', chartLook_light: 'vaag',
     chartAxis: (a, b) => `As van ${a} tot ${b}`, chartLineAt: 'Lijn', chartMarked: 'Gemarkeerd', chartNoValue: 'geen waarde', chartFromTo: (a, b) => `${a} tot en met ${b}`, chartAfter: (a) => `na ${a}`,
diff --git a/tests/chartfunnel.test.js b/tests/chartfunnel.test.js
index c37bd5a..cf288ab 100644
--- a/tests/chartfunnel.test.js
+++ b/tests/chartfunnel.test.js
@@ -51,15 +51,16 @@ test('the overall rate comes from the counts, and each site has its rate and lim
 });
 
 test('the words give every site with its counts, rate and limits, in both languages', () => {
-  const [nl] = chartText(translator('nl'), FUNNEL, 'nl');
-  assert.ok(nl.startsWith('Vestigingen op tijd: trechterplot, één stip per geval. As van 50 tot 100 (%). Naar rechts: orders, van 0 tot 400.'), nl);
+  const parts = chartText(translator('nl'), FUNNEL, 'nl'), nl = parts.join(' ');
+  assert.deepEqual(parts.map((s) => s.split(' ')[0]), ['Vestigingen', 'vestiging', 'Lijn'], 'three paragraphs: the axes, the sites, the lines and the ring');
+  assert.ok(nl.startsWith('Vestigingen op tijd: trechterplot. As van 50 tot 100 (%). Naar rechts: orders, van 0 tot 400.'), nl);
   assert.ok(nl.includes('vestiging (gevuld): 18 van 20 is 90,0% (grenzen 55,0% tot 100,0%); 24 van 30'), nl);
   assert.ok(nl.includes('122 van 180 is 67,8% (grenzen 76,1% tot 92,8%)'), nl);
   assert.ok(nl.includes('Lijn gemiddelde: 85,0% (1572 van 1850).'), nl);
   assert.ok(nl.includes('Lijn grenzen: bij elke stip hierboven.'), nl);
   assert.ok(nl.endsWith('Gemarkeerd buiten de grenzen: 122 van 180 is 67,8%.'), nl);
-  const [en] = chartText(translator('en'), FUNNEL, 'en');
-  assert.ok(en.includes('funnel plot, one dot per case') && en.includes('To the right: orders, from 0 to 400.'), en);
+  const en = chartText(translator('en'), FUNNEL, 'en').join(' ');
+  assert.ok(en.includes('Sites on time: funnel plot. Axis') && en.includes('To the right: orders, from 0 to 400.'), en);
   assert.ok(en.includes('122 of 180 is 67.8% (limits 76.1% to 92.8%)') && en.includes('Line average: 85.0% (1572 of 1850).'), en);
 });
 
@@ -101,11 +102,26 @@ const BAD = [
   ['no refs', (c) => { delete c.refs; }, 'refs of a funnel are one average and one limit'],
   ['a stretch', (c) => { c.marks = [{ from: 1, to: 2, label: { nl: 'a', en: 'a' } }]; }, 'mark 1: only a line chart has a stretch or a break'],
   ['a ring on no site', (c) => { c.marks[0].at = [13]; }, 'mark 1 at must list 1 to 12 different points that have a value'],
+  ['a ring on a site inside its limits', (c) => { c.marks[0].at = [7]; }, 'marks must ring exactly the sites outside their limits (8)'],
+  ['a ring on a site too many', (c) => { c.marks[0].at = [1, 8]; }, 'marks must ring exactly the sites outside their limits (8)'],
+  ['a site outside without its ring', (c) => { c.series[0].values[9] = 180; }, 'marks must ring exactly the sites outside their limits (8, 10)'],
+  ['a ring where no site is outside', (c) => { c.series[0].values[7] = 153; }, 'marks must ring exactly the sites outside their limits (none)'],
+  ['two sites on one dot', (c) => { c.series[0].of[1] = 20; c.series[0].values[1] = 18; }, 'sites 1 and 2 are both 18 of 20 and draw as one dot; change a count'],
+  ['a site just outside, on the line to the eye', (c) => { c.series[0].values[11] = 306; c.marks[0].at = [8, 12]; }, 'site 12 (306 of 400) is outside but its dot touches the limit line, which reads as inside; change its count'],
   ['a hatched dot', (c) => { c.series[0].look = 'hatched'; }, 'dots have only the looks solid and outline'],
   ['panels', (c) => { c.panels = [{ title: c.title }, { title: c.title }]; }, 'panel 1 type funnel stands alone, without panels'],
 ];
 for (const [name, change, message] of BAD) test(`refused: a funnel with ${name}`, () => assert.ok(errs(change).includes(`x: chart ${message}`), JSON.stringify(errs(change))));
 
+test('a funnel without a ring is allowed, so that a question can ask, and rings may be split over two marks', () => {
+  assert.deepEqual(errs((c) => { delete c.marks; }), []);
+  assert.deepEqual(errs((c) => { c.series[0].values[9] = 180; c.marks.push({ at: [10], label: { nl: 'ook buiten', en: 'also outside' } }); }), []);
+});
+test('a list that is far too long is refused without computing its limits', () => {
+  const many = Array.from({ length: 100000 }, () => 100000);
+  assert.ok(errs((c) => { c.series[0].of = many; c.series[0].values = many.map(() => 50000); c.x = { ...c.x, max: 100000, step: 50000 }; }).includes('x: chart series 1 needs 2 to 40 values'));
+});
+
 test('sizes belong to a funnel only, and broken data never throws', () => {
   const c = structuredClone(CHARTS.fore); c.series[0].of = [1]; const out = []; checkChart(c, 'x', out);
   assert.ok(out.includes('x: chart series 1 has an unknown field of'));
```

## The approved lesson entry

It goes in the drafts of `perf.variation` after the fixes above. The chart replaces the table `smallcounts.limits`, because a lesson has at most two pictures. It appears after block 2, where the text explains it. The four sizes of the table stay in block 1.

**Block 2, second paragraph**

- nl: "In één grafiek heet dit een trechterplot (funnel plot). Elke stip is een vestiging. Hoe verder naar rechts, hoe meer orders; omhoog staat het percentage op tijd, vanaf 50. De streepjeslijn is het gemiddelde. De stippellijnen zijn de grenzen: door toeval alleen valt een vestiging er bijna nooit buiten. Eén vestiging ligt buiten de grenzen: de ring."
- en: "In one chart this is a funnel plot. Each dot is a site. Further right means more orders; upwards is the percentage on time, from 50. The dashed line is the average. The dotted lines are the limits: by chance alone a site almost never falls outside. One site lies outside the limits: the ring."

**Alt text** (as in the README; it fits the picture)

- nl: "Trechterplot van twaalf vestigingen: het aantal orders naar rechts, het percentage op tijd omhoog. Eén vestiging, met 180 orders en 68 procent, ligt onder de grens."
- en: "Funnel plot of twelve sites: number of orders to the right, percentage on time upwards. One site, with 180 orders and 68 percent, lies below the limit."

Ready to apply (`git apply`), README included:

```patch
diff --git a/docs/superpowers/content/drafts/perf.variation/compare.README.md b/docs/superpowers/content/drafts/perf.variation/compare.README.md
index afeb748..5dd7950 100644
--- a/docs/superpowers/content/drafts/perf.variation/compare.README.md
+++ b/docs/superpowers/content/drafts/perf.variation/compare.README.md
@@ -27,14 +27,14 @@ All plants, teams and figures are made up.
 - `regress.three`: each week sums to 510, average 85. Week 3 is 86 89 84 85 88 78. Lowest: week 1 B (78), week 2 D (76), week 3 F (78). B returns to 88, D to 85.
 - `regress.blame`: team C 88 80 86 91 83 74 87 82 90 84; team D 82 89 84 79 88 74 86 91 81 87. Both 74 in week 6; week 7: C 87, D 86. Usual level 85. The bad week is inside the limits from all ten weeks (about 64 to 105 for C, 63 to 106 for D), and also inside those from weeks 1 to 5 (68 to 104 and 67 to 102).
 - `smallcounts.sites`: A 5/5 = 100, B 176/200 = 88, C 258/300 = 86, D 126/150 = 84, E 205/250 = 82, F 3/5 = 60.
-- `smallcounts.limits` (table), average 85, exact binomial limits, 0.1 percent on each side: 5 orders 20 to 100, 20 orders 55 to 100, 100 orders 73 to 95, 400 orders 79 to 90 percent (rounded).
+- `smallcounts` part `funnel`, the four sizes in the text, average 85, exact binomial limits, 0.1 percent on each side: 5 orders 20 to 100, 20 orders 55 to 100, 100 orders 73 to 95, 400 orders 79 to 90 percent (rounded).
 - `boardcompare.years`: months 1-11 and 13-24 between 83 and 87; month 12 is 96; month 24 is 85; 96 - 85 = 11 points.
 - `boardcompare.ytd` (equal orders each month): Jan-Mar 95; April (285+83)/4 = 92; May 450/5 = 90; June 534/6 = 89. Target 88.
 - Worked and faded examples: 1/4 = 25%, 45/300 = 15%, 80/320 = 25%, 2/6 = 33%; in the worked example of `regress` 74 to 84 and 75 to 85 are both 10 points, months of the past year 74 to 94, average 85; in the scene March 74, April 86.
 
-## Funnel plot for `smallcounts`, part `funnel` (chart form does not exist yet)
+## Funnel plot for `smallcounts`, part `funnel` (`smallcounts.funnel`)
 
-The lesson is complete without it; the table above carries the idea. Data: 12 sites, orders and orders on time, with the lowest and highest percentage still inside. The limits are exact binomial limits around 85 percent, 0.1 percent on each side. They are given as data; the component does not calculate.
+Data: 12 sites, orders and orders on time, with the lowest and highest percentage still inside. The limits are exact binomial limits around 85 percent, 0.1 percent on each side. The chart computes them, and the average, from the orders and the orders on time; this table is the check.
 
 | Orders | On time | % | Lowest inside | Highest inside |
 |---|---|---|---|---|
@@ -53,14 +53,9 @@ The lesson is complete without it; the table above carries the idea. Data: 12 si
 
 Average: 1572/1850 = 85.0%. One site is outside: 180 orders, 67.8%, about 8 points below its limit.
 
-To build: straight lines between the limits, one below and one above; the upper line is capped at 100 (where there is no limit it stays at 100). A dot on a line counts as inside. One pair of limits only. Axis up 50 to 100 in steps of 10, axis across 0 to 400 orders. The site outside gets a ring. The chart replaces the table (a lesson has at most two pictures) and the second paragraph of block 2.
+Without that site the average is 1450/1670 = 86.8% and the verdict on every site is the same, so it may count in the average.
 
-Text for the day the chart exists:
-
-- nl: "Zet je dit in één grafiek, dan heet het een trechterplot (funnel plot). Elke stip is een vestiging. Naar rechts staat het aantal orders, omhoog het percentage op tijd. De streepjeslijn is het gemiddelde, de stippellijnen zijn de grenzen. De as begint bij 50. Eén vestiging ligt buiten de grenzen: de ring."
-- en: "In one chart this is called a funnel plot. Each dot is a site. To the right is the number of orders, upwards the percentage on time. The dashed line is the average, the dotted lines are the limits. The axis starts at 50. One site lies outside the limits: the ring."
-- Alt (nl): "Trechterplot van twaalf vestigingen: het aantal orders naar rechts, het percentage op tijd omhoog. Eén vestiging, met 180 orders en 68 procent, ligt onder de grens."
-- Alt (en): "Funnel plot of twelve sites: number of orders to the right, percentage on time upwards. One site, with 180 orders and 68 percent, lies below the limit."
+The chart replaced the table (a lesson has at most two pictures) and the second paragraph of block 2. A dot on a line counts as inside.
 
 ## Departures and open points
 
diff --git a/docs/superpowers/content/drafts/perf.variation/compare.en.js b/docs/superpowers/content/drafts/perf.variation/compare.en.js
index 2294a59..13d3e23 100644
--- a/docs/superpowers/content/drafts/perf.variation/compare.en.js
+++ b/docs/superpowers/content/drafts/perf.variation/compare.en.js
@@ -361,11 +361,11 @@ export default {
           title: 'How far does chance go?',
           teach: [
             'How small a site is decides how far chance can push its figure. Suppose all sites are equally good, with an average of 85 percent. See what then fits chance:\n\n• 5 orders: 20 to 100 percent\n• 20 orders: 55 to 100 percent\n• 100 orders: 73 to 95 percent\n• 400 orders: 79 to 90 percent\n\nThose are the limits for that size. You do not have to work them out; ask an analyst for them.',
-            'If a site is inside its limits, its place in a ranking tells you nothing. If it is outside, that is a signal: check the count first, then look for the cause in the work.\n\nAn analyst can put this in one chart: a funnel plot. Each site is a dot. The more orders, the further to the right, and the closer together the limits are.',
+            'If a site is inside its limits, its place in a ranking tells you nothing. If it is outside, that is a signal: check the count first, then look for the cause in the work.\n\nIn one chart this is a funnel plot. Each dot is a site. Further right means more orders; upwards is the percentage on time, from 50. The dashed line is the average. The dotted lines are the limits: by chance alone a site almost never falls outside. One site lies outside the limits: the ring.',
           ],
           why: ['A small site may stray further than a large one. With one limit for everybody the smallest keeps getting the blame or the prize.', 'That way you only visit where something is probably going on, and not whoever had bad luck this month.'],
           simpler: ['Picture a coin. Toss it five times and it may be heads five times. Toss it a hundred times and you always end up somewhere around half. The more tosses, the smaller the part chance plays.', null],
-          pictures: [{ id: 'perf.variation.smallcounts.limits', alt: 'Table, what fits chance: 5 orders 20 to 100 percent, 20 orders 55 to 100, 100 orders 73 to 95, 400 orders 79 to 90.' }],
+          pictures: [{ id: 'perf.variation.smallcounts.funnel', alt: 'Funnel plot of twelve sites: number of orders to the right, percentage on time upwards. One site, with 180 orders and 68 percent, lies below the limit.' }],
           example: {
             kind: 'faded',
             text: 'Made-up example. Four depots, late deliveries this month: depot North 1 of 4, depot East 45 of 300, depot South 80 of 320, depot West 2 of 6. Senior management wants a ranking on Friday.',
diff --git a/docs/superpowers/content/drafts/perf.variation/compare.nl.js b/docs/superpowers/content/drafts/perf.variation/compare.nl.js
index c95a470..b781d29 100644
--- a/docs/superpowers/content/drafts/perf.variation/compare.nl.js
+++ b/docs/superpowers/content/drafts/perf.variation/compare.nl.js
@@ -361,11 +361,11 @@ export default {
           title: 'Hoe ver gaat toeval?',
           teach: [
             'Hoe klein een vestiging is, bepaalt hoe ver toeval haar cijfer kan duwen. Stel dat alle vestigingen even goed zijn en gemiddeld 85 procent halen. Kijk wat er dan past bij toeval:\n\n• 5 orders: 20 tot 100 procent\n• 20 orders: 55 tot 100 procent\n• 100 orders: 73 tot 95 procent\n• 400 orders: 79 tot 90 procent\n\nDat zijn de grenzen voor die grootte. Je hoeft ze niet uit te rekenen; vraag ze aan een analist.',
-            'Ligt een vestiging binnen haar grenzen, dan zegt haar plek op een ranglijst niets. Ligt ze erbuiten, dan is dat een signaal: eerst de telling controleren, dan de oorzaak in het werk zoeken.\n\nEen analist kan dit in één grafiek zetten: een trechterplot (funnel plot). Elke vestiging is een stip. Hoe meer orders, hoe verder naar rechts, en hoe dichter de grenzen bij elkaar liggen.',
+            'Ligt een vestiging binnen haar grenzen, dan zegt haar plek op een ranglijst niets. Ligt ze erbuiten, dan is dat een signaal: eerst de telling controleren, dan de oorzaak in het werk zoeken.\n\nIn één grafiek heet dit een trechterplot (funnel plot). Elke stip is een vestiging. Hoe verder naar rechts, hoe meer orders; omhoog staat het percentage op tijd, vanaf 50. De streepjeslijn is het gemiddelde. De stippellijnen zijn de grenzen: door toeval alleen valt een vestiging er bijna nooit buiten. Eén vestiging ligt buiten de grenzen: de ring.',
           ],
           why: ['Een kleine vestiging mag verder afwijken dan een grote. Met één grens voor iedereen krijgt de kleinste steeds de schuld of de prijs.', 'Zo ga je alleen op bezoek waar waarschijnlijk iets aan de hand is, en niet bij wie deze maand pech had.'],
           simpler: ['Denk aan een munt. Gooi je vijf keer, dan kan het vijf keer kop zijn. Gooi je honderd keer, dan zit je altijd ergens rond de helft. Hoe vaker je gooit, hoe kleiner de rol van toeval.', null],
-          pictures: [{ id: 'perf.variation.smallcounts.limits', alt: 'Tabel, wat past bij toeval: 5 orders 20 tot 100 procent, 20 orders 55 tot 100, 100 orders 73 tot 95, 400 orders 79 tot 90.' }],
+          pictures: [{ id: 'perf.variation.smallcounts.funnel', alt: 'Trechterplot van twaalf vestigingen: het aantal orders naar rechts, het percentage op tijd omhoog. Eén vestiging, met 180 orders en 68 procent, ligt onder de grens.' }],
           example: {
             kind: 'faded',
             text: 'Verzonnen voorbeeld. Vier depots, te late leveringen deze maand: depot Noord 1 van 4, depot Oost 45 van 300, depot Zuid 80 van 320, depot West 2 van 6. De directie wil vrijdag een ranglijst.',
diff --git a/docs/superpowers/content/drafts/perf.variation/compare.pictures.js b/docs/superpowers/content/drafts/perf.variation/compare.pictures.js
index b756b9f..26b4334 100644
--- a/docs/superpowers/content/drafts/perf.variation/compare.pictures.js
+++ b/docs/superpowers/content/drafts/perf.variation/compare.pictures.js
@@ -51,16 +51,13 @@ export default {
     series: [s('solid', L('on time', 'op tijd'), [100, 88, 86, 84, 82, 60])],
     marks: [{ at: [1, 6], label: L('small site', 'kleine vestiging') }],
   },
-  // perf.variation.smallcounts, part "funnel": what fits chance per size, average 85; exact binomial limits, 0.1% on each side
-  'perf.variation.smallcounts.limits': {
-    kind: 'table',
-    head: [L('orders'), L('fits chance', 'past bij toeval')],
-    rows: [
-      [L('5'), L('20 to 100 percent', '20 tot 100 procent')],
-      [L('20'), L('55 to 100 percent', '55 tot 100 procent')],
-      [L('100'), L('73 to 95 percent', '73 tot 95 procent')],
-      [L('400'), L('79 to 90 percent', '79 tot 90 procent')],
-    ],
+  // perf.variation.smallcounts, part "funnel": twelve sites; the average (1572 of 1850) and the exact binomial limits, 0.1% on each side, are computed by the chart
+  'perf.variation.smallcounts.funnel': {
+    kind: 'chart', type: 'funnel', title: L('Orders on time, per site', 'Orders op tijd, per vestiging'),
+    axis: { min: 50, max: 100, step: 10, unit: pct }, x: { min: 0, max: 400, step: 100, title: L('orders') },
+    refs: [{ role: 'average', label: L('average', 'gemiddelde') }, { role: 'limit', label: L('limits', 'grenzen') }],
+    series: [{ look: 'solid', label: L('site', 'vestiging'), values: [18, 24, 35, 51, 66, 87, 122, 122, 193, 228, 278, 348], of: [20, 30, 40, 60, 80, 100, 140, 180, 220, 260, 320, 400] }],
+    marks: [{ at: [8], label: L('outside the limits', 'buiten de grenzen') }],
   },
   // perf.variation.boardcompare, part "lastyear": one odd month last year
   'perf.variation.boardcompare.years': {
```
