# perf.data D0 drafts (22 Dec): "Gegevens verzamelen / Collecting data" (`collect`)

Draft only, not registered in the app. Files: `collect.nl.js`, `collect.en.js` (same keys and structure). Format follows `../perf.goals/goal.*.js`.

| Level | Lesson | Parts | pre + recall + practice | Teaches that the level below does not |
|---|---|---|---|---|
| Basis | `perf.data.record` | 3 | 1 + 4 + 3 | a KPI is built from records; one record is one thing; which fields |
| Werkkennis | `perf.data.routine` | 5 | 1 + 5 + 3 | set up a weekly record with a crew |
| Gevorderd | `perf.data.method` | 4 | 1 + 4 + 3 | choose how to collect, a sample, how precise, when to stop |
| Expert | `perf.data.burden` | 4 | 1 + 4 + 3 | all the forms together: burden, use, fear, who may stop |

All questions are tap answers (mc, best, all, order, match); no num, no gap, no calculations. All companies and numbers are made up and marked as examples.

## Deviations and choices

- `method` part 1 "three ways": read as system, automatic and by hand. The sample is its own part 2, so it is not counted as one of the three, although the lesson title names it.
- The Conte study is cited once (`record` part `fields`), not again in `routine`. Its "errors are probably not random" is `[check]` in the proposal and is not used.
- The worked example with the reason sheet sits in `routine` part `reasons`; it already names the shift leader who watches over the sheet, which part `trial` then teaches.
- The link to `perf.kpis.choose` (in `method` part `stop`) says "choosing KPIs" without a lesson name, because that lesson is not registered yet. Add the title at wiring.
- `burden` part `who` adds one practice tip not in the proposal, in the safer form from the review: only with the owner's agreement, long enough, the recording carries on, a possibly compulsory report is checked first, and silence is a sign, not proof.
- No bank items (the blueprint comes first). The bank should not add another "look at what exists first" item: `routine` already asks it three times.

## Pictures

The lessons already refer to them (`pictures` in the part). At wiring, move this to `src/content/courses/pictures/perf.data.js`. Every label occurs in the lesson text in both languages.

```js
const L = (en, nl) => ({ en, nl });

export default {
  'perf.data.record.line': {
    kind: 'table',
    head: [L('Field', 'Veld'), L('This line', 'Deze regel')],
    rows: [
      [L('order number', 'ordernummer'), L('4711', '4711')],
      [L('line number', 'regelnummer'), L('2', '2')],
      [L('agreed delivery date', 'afgesproken leverdatum'), L('12 May', '12 mei')],
      [L('actual delivery date', 'werkelijke leverdatum'), L('14 May', '14 mei')],
    ],
  },
  'perf.data.routine.sheet': {
    kind: 'table',
    head: [L('Machine', 'Machine'), L('Minutes', 'Minuten'), L('Reason', 'Reden')],
    rows: [
      [L('Press 1', 'Pers 1'), L('15', '15'), L('no material', 'geen materiaal')],
      [L('Press 3', 'Pers 3'), L('40', '40'), L('breakdown', 'storing')],
      [L('Press 2', 'Pers 2'), L('10', '10'), L('changeover', 'omstellen')],
    ],
  },
};
```

## Sources per claim

Grades as in the proposal: A experiments, meta-analysis or standard; B consistent peer-reviewed or expert support; C practitioner sources and craft. Nothing was re-checked in a primary text for these drafts; the status column repeats what the proposal records.

| Claim (lesson) | Source | Grade | Status |
|---|---|---|---|
| Organisations often measure the wrong things; work back from the decision (record) | Hubbard, How to Measure Anything, 3rd ed. 2014 | B/C | confirmed in secondary sources |
| Missing values in work orders distorted the KPIs, one case study (record) | Conte, Bolland, Phan, Brundage and Sexton 2021, PHM Society European Conference 6(1) | B | abstract page |
| Look at what exists, few fields, short reason list, one-shift trial, show results back (routine) | practice; no controlled test found, and the lesson says so | C | |
| Ways of collecting, sampling, precision rule of thumb, end and review date (method) | practice and elementary sampling reasoning | C | precision rule is labelled a rule of thumb |
| Machines for when and how long, people for why (method) | `eng.industry40.machinedata` | C | recalled from the live lesson |
| Forms pile up, useful fields suffer, ask for the last use, fear, who may stop (burden) | practice; the lesson says it is not tested research | C | |
| An employer must record working hours (burden example) | Arbeidstijdenwet art. 4:3 lid 1 | law | read in the official text (BWBR0007671, in force from 1 July 2025); the lesson names no article |
| Works council and privacy first for records on persons (burden) | WOR art. 27(1)(k) and (l); `pm.measure.people` | law | `[check]` in the proposal (official page did not load); the lesson names no article |

## Checks run on the drafts

`checkLesson` (with the tiers 1 to 4), `checkParts` (every why required), `danglingRefs`, `checkModulePictures`, `checkKindParity`, `selectAllPrefix` and `lintQuestion` on every pre, recall and practice item: no errors and no lint findings. nl and en have the same parts, ask lists, counts, kinds and key positions. Key positions over the 21 single-choice items: 4 / 6 / 6 / 5. The key is never the only longest or the only shortest option, except the Dutch `method` pre question, where the review's wording makes it longest by one character. The right options of the six select-all items sit in a different position pattern per question, the same in nl and en. `validate.js` and `scripts/lintquestions.js` read registered modules only, so they do not see these files.
