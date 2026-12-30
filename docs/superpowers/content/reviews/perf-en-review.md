# English review: perf.data, perf.kpis, perf.goals

Read in full: the English lessons and banks of all three modules, from the drafts and as wired (worktree perf-w2). The Dutch was compared by script (digits per string, position of the key) and by hand where that flagged something. Nothing was edited in the worktree.

## Verdicts

- perf.data: good to go live. No error of fact, no wrong key, no sum that does not add up. 12 wording fixes, none blocking.
- perf.kpis: sound, with the most Dutch-shaped English of the three. No error of fact, no wrong key.
- perf.goals: clean. No error of fact, no wrong key. Two short keys.

Checked and correct: the sums (reconciliation, percentages, mix, average and median, the driver trees, the goal cascades), the dated sources as far as they can be judged from memory (none looked up online), and the chart items against their chart data.

## Outside the drafts

- `src/content/courses/index.js` line 542: the module title "Data you can steer on" has the same Dutchism; suggest "Data you can steer by". It is not in a draft, so it is not in the pairs below. Check the tests after changing it.

## Left as they are (optional)

- perf.kpis old, recall "What turns a figure into a KPI?": the key is clearly the shortest option, but the wording is pinned to pm.perform.kpis (lintOk).
- "parts maker" and "parts manufacturer", "team lead", "shift lead" and "team leader", and "figure", "number" and "indicator" are used side by side. Too spread out to change now.

## Replacements

Kinds: steer-on ("steer on" becomes "steer by"), moves-along (Dutch "meebewegen"), kink ("break"), own-numbers ("local numbers"), word-order, two-names, length (key clearly longest or shortest), wording.

## perf.data

Occurrences per kind: steer-on 10, wording 2.

`docs/superpowers/content/drafts/perf.data/trust.en.js`

- Old: `to steer on,`
- New: `to steer by,`
- Old: `you steer on an`
- New: `you steer by an`
- Old: `not steer on it',`
- New: `not steer by it',`
- Old: `to steer on?',`
- New: `to steer by?',`
- Old: `can steer on it?`
- New: `can steer by it?`
- Old: `to steer on it.`
- New: `to steer by it.`
- Old: `'Lying bars: four`
- New: `'Horizontal bars: four`
- Old: `enough to steer on', 'Without`
- New: `enough to steer by', 'Without`
- Old: `close: 'With 80 percent the 8.2 is reliable enough to steer on',`
- New: `close: 'With 80 percent the 8.2 is reliable enough to steer by',`
- Old: `can steer on',`
- New: `can steer by',`

`docs/superpowers/content/drafts/perf.data/source.en.js`

- Old: `team steers on'],`
- New: `team steers by'],`

`docs/superpowers/content/drafts/perf.data/shape.en.js`

- Old: `median. The dashed line has the text “from here: median, not average”. On`
- New: `median. The dashed line is labelled “from here: median, not average”. On`

## perf.kpis

Occurrences per kind: steer-on 32, wording 8, own-numbers 5, kink 4, word-order 3, moves-along 7, length 6, two-names 3.

`docs/superpowers/content/drafts/perf.kpis/few.en.js`

- Old: `else steers on it`
- New: `else steers by it`
- Old: `team steers on about`
- New: `team steers by about`
- Old: `sales steer on these.`
- New: `sales steer by these.`
- Old: `transport steer on it.`
- New: `transport steer by it.`
- Old: `team steers on.',`
- New: `team steers by.',`
- Old: `not steer on it.'`
- New: `not steer by it.'`
- Old: `differently', 'Teams steer on numbers they`
- New: `differently', 'Teams steer by numbers they`
- Old: `answer: 'Teams steer on numbers they`
- New: `answer: 'Teams steer by numbers they`
- Old: `is steered on is`
- New: `is steered by is`
- Old: `may steer on numbers`
- New: `may steer by numbers`
- Old: `operator steers on “jobs`
- New: `operator steers by “jobs`
- Old: `director steers on customer`
- New: `director steers by customer`
- Old: `'Let the team choose a free number that it finds convenient',`
- New: `'Let the team freely pick whatever number happens to suit it',`
- Old: `'The same set for the regions for a year and then their own numbers',`
- New: `'The same set for the regions for a year and then local numbers',`
- Old: `'A small core for comparison and a few own numbers per region'],`
- New: `'A small core for comparison and a few local numbers per region'],`
- Old: `'A small core for comparison and a few own numbers per region',`
- New: `'A small core for comparison and a few local numbers per region',`
- Old: `comparison and the own numbers keep the regions owners of`
- New: `comparison and the local numbers keep the regions owners of`
- Old: `team steers on',`
- New: `team steers by',`
- Old: `level steers on the`
- New: `level steers by the`
- Old: `gets two or three of its own numbers,`
- New: `gets two or three numbers of its own,`
- Old: `is steered on and`
- New: `is steered by and`
- Old: `name, who also watches the limit on the number of numbers.`
- New: `name, who also watches the limit on how many numbers there are.`
- Old: `not steer on it,`
- New: `not steer by it,`
- Old: `quarter. A demand from outside stays in the report and nobody knowing means drop.',`
- New: `quarter. A number demanded from outside stays in the report, and if nobody knows, it goes.',`
- Old: `whole, who guards the limit on the number of numbers.'`
- New: `whole, who guards the limit on how many numbers there are.'`

`docs/superpowers/content/drafts/perf.kpis/lead.en.js`

- Old: `drops.\n\nThe first kink is between job`
- New: `drops.\n\nThe first break is between job`
- Old: `nobody steers on that.`
- New: `nobody steers by that.`
- Old: `'The number before the kink is`
- New: `'The number before the break is`
- Old: `I steer on.”',`
- New: `I steer by.”',`
- Old: `numbers, we see in an hour where it kinks. Without that place you`
- New: `numbers, we see in an hour where the chain breaks. Without that place you`
- Old: `'Explains why the place of the kink is needed first',`
- New: `'Explains why finding the break comes first',`
- Old: `outcome. A leading number for delivery you look for to the left of delivery.',`
- New: `outcome. For a leading number for delivery, look to the left of delivery.',`
- Old: `to steer on it.`
- New: `to steer by it.`
- Old: `'Keeps the number of numbers limited',`
- New: `'Keeps the list of numbers short',`
- Old: `chart. If you look only in the chart, you`
- New: `chart. If you look only at the chart, you`
- Old: `'A line that does not move along does not always say`
- New: `'A line that does not move with the other does not always say`
- Old: `  'The share of orders with material present, even though planner and purchasing steer it together',`
- New: `  'The material share, though planner and purchasing steer it together',`
- Old: `answer: 'The share of orders with material present, even though planner and purchasing steer it together',`
- New: `answer: 'The material share, though planner and purchasing steer it together',`
- Old: `slow; choose one that moves along in the same week',`
- New: `slow; choose one that moves in the same week',`
- Old: `later, and does not just happen to move along at the same time.'`
- New: `later, and does not just happen to move at the same time.'`
- Old: `control. You return to this under behaviour.',`
- New: `control. You will come back to this when behaviour is the subject.',`
- Old: `to steer on.`
- New: `to steer by.`
- Old: `works', 'An accident comes too rarely and too late; put a leading number next to it', 'Look`
- New: `works', 'Accidents are too rare and too late; add a leading number', 'Look`
- Old: `answer: 'An accident comes too rarely and too late; put a leading number next to it',`
- New: `answer: 'Accidents are too rare and too late; add a leading number',`

`docs/superpowers/content/drafts/perf.kpis/tree.en.js`

- Old: `are. When they move along, the gain at`
- New: `are. When they shift as well, the gain at`
- Old: `team steers on only`
- New: `team steers by only`

`docs/superpowers/content/drafts/perf.kpis/define.en.js`

- Old: `['A disappointing number can then be fixed with a softer rule instead of with better work',`
- New: `['A bad figure can be fixed with a softer rule, not better work',`
- Old: `answer: 'A disappointing number can then be fixed with a softer rule instead of with better work',`
- New: `answer: 'A bad figure can be fixed with a softer rule, not better work',`
- Old: `'A rule of a plant next to the group definition, with`
- New: `'A plant’s own rule alongside the group definition, with`

`docs/superpowers/content/drafts/perf.kpis/old.en.js`

- Old: `company steers on)`
- New: `company steers by)`
- Old: `'People can steer on a handful`
- New: `'People can steer by a handful`
- Old: `can steer on about`
- New: `can steer by about`
- Old: `people steer on.',`
- New: `people steer by.',`
- Old: `to steer on',`
- New: `to steer by',`
- Old: `can steer on every`
- New: `can steer by every`
- Old: `swing? Look for the branch that moves along; a`
- New: `swing? Look for the branch that moves with the top; a`
- Old: `nobody steers on.',`
- New: `nobody steers by.',`
- Old: `should steer on what`
- New: `should steer by what`
- Old: `evidence.\n\nIf the effect does not move along, the arrow is`
- New: `evidence.\n\nIf the effect does not move with it, the arrow is`

`docs/superpowers/content/drafts/perf.kpis/bank.en.js`

- Old: `starts steering on “order`
- New: `starts steering by “order`
- Old: `it. What is the load factor, and for whom?',`
- New: `it. What kind of number is the load factor, and for whom?',`
- Old: `company steers on trips`
- New: `company steers by trips`
- Old: `  'A keeper of the board, with a limit on the number',`
- New: `  'A board manager, with a limit on the number',`
- Old: `answer: 'A keeper of the board, with a limit on the number',`
- New: `answer: 'A board manager, with a limit on the number',`
- Old: `'A leading number for delivery you look for to the left of delivery.',`
- New: `'For a leading number for delivery, look to the left of delivery.',`
- Old: `'Keep it until the result moves along at some point',`
- New: `'Keep it until the result moves with it at some point',`
- Old: `time. You want double assurance. Which`
- New: `time. You want dual assurance. Which`
- Old: `so steer on the`
- New: `so steer by the`

## perf.goals

Occurrences per kind: length 4.

`docs/superpowers/content/drafts/perf.goals/goal.en.js`

- Old: `'Improving the system itself'],`
- New: `'Improving the system, so that the result itself changes'],`
- Old: `'Improving the system itself',`
- New: `'Improving the system, so that the result itself changes',`

`docs/superpowers/content/drafts/perf.goals/execution.en.js`

- Old: `director', 'Teams learn to make the board look safe', 'Teams`
- New: `director', 'Teams learn how to make their board look safe', 'Teams`
- Old: `answer: 'Teams learn to make the board look safe',`
- New: `answer: 'Teams learn how to make their board look safe',`

## Check results

The pairs above were applied to a scratch copy, then perfwire ran for the three modules.

- validate.js: all content checks passed.
- lintquestions.js: exit 0, no perf.data, perf.kpis or perf.goals findings (same as before).
- tests/perf*.test.js and tests/content*.test.js: 153 of 153 pass.
