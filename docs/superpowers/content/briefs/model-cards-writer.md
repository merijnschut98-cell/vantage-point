# Model cards: what a writer must know

1. One file per module: `src/content/courses/models/<moduleId>.js` (copy `pm.intake.js`). A new file also goes into `SHELL` in `sw.js`. The id ends in the micro lesson that shows it. A picture that shows the same goes out of the lesson and of `pictures/`.
2. In the micro lesson, in nl and en: `model: { id, after }`, `after` the number of the teach block (from 0) or `'example'`. Take the block after which everything on both sides of the card has been explained; a model explained over two blocks or two micro lessons comes after the last.
3. Labels are the lesson's own words, the words its questions use too, in both languages. Read the lesson's questions before you name a part.
4. The example on the back stands on its own: no "the plant" or "step 3" from a card he has not read yet.
5. Shapes and their data: `src/ui/modelshapes.js` (shared shapes) and `src/ui/modelscenes.js` (drawings of one model, such as `iceberg`, `kata`, `rings`, `stack`, `melon`, `stones`, `strip`, `pipe`) and `src/ui/modelcharts.js` (`tiles`, `lanes`, `pareto`, `fork`, `scatter`, `sheet`) and `src/ui/modellean.js` (Lean and flow, data below) and `src/ui/modelworld.js` (`triangle`, `fronts`, `plume`, `circuit`, `dots`, `distances`; data in rule 13) and `src/ui/modelquality.js` (quality, data below) and `src/ui/modelproject.js` (advice and stuck projects, data below) and `src/ui/modeltalk.js` (negotiating and leading outside your field, data below) and `src/ui/modelplan.js` (planning, data below) and `src/ui/modelagile.js` (agile, Scrum and group work, data below) and `src/ui/modelearth.js`, `modelclimate.js`, `modelresources.js` and `modelpeople.js` (world.earth, data below) and `src/ui/modelrun.js` (running and closing a project, data below) and `src/ui/modeldevops.js` (software delivery and IT service, data below) and `src/ui/modelit.js` (IT projects and scaling, data below) and `src/ui/modelrel.js` (reliability, data below) and `src/ui/modelportfolio.js` (programmes and governance, data below) and `src/ui/modelspc.js` (measurement and SPC, data below) and `src/ui/modelcost.js` (cost engineering, data below) and `src/ui/modelot.js` (plant automation, IT and OT, data below) and `src/ui/modelplant.js` (IT basics and Industry 4.0, data below) and `src/ui/modelfluids.js` (pumps, pipes and heat, data below) and `src/ui/modelsecure.js` (cyber security, data below) and `src/ui/modelshop.js` (lines, machining and joining, data below) and `src/ui/modelprocess.js` (process technology, data below) and `src/ui/modelgrid.js` (electricity and the grid, data below) and `src/ui/modeldrawings.js` (drawings, controls and materials, data below) and `src/ui/modelstation.js` (grid planning, switchgear and transformers, data below) and `src/ui/modelgoals.js` (goals, hoshin, OGSM, OKR and 4DX, data below) and `src/ui/modelkpi.js` (indicators that steer, data below) and `src/ui/modelvariation.js` (variation, limits and signals, data below) and `src/ui/modeldash.js` (dashboards and visual management, data below) and `src/ui/modelrhythm.js` (meeting rhythm, data below) and `src/ui/modelbehaviour.js` (behaviour and incentives, data below) and `src/ui/modelperftalk.js` (talking about a number: feedback and agreements, data below); each file at most 25 kB, the pencil is `src/ui/modeldraw.js`. `steps` (arrows) only for a real order; equal parts of one thing: `blocks` with `under`; levels: `stairs`, or `funnel` with `up` (a pyramid) where the base is the widest. Fixed numbers: loop 4 or 5, quad 4, fishbone 6, columns 5, blocks 3, stopbars 4, stones 3, tiles 8, fork 2, scatter 2. Try a shared shape first; a drawing of its own only when the form is the point. Colours only through the `mc-` classes, so light and dark both work.
6. Limits: 10 labels, 3 to 5 parts of 18 words, example 35, description 30. Write whole, plain sentences, never notes: since the compact card (26 December) three or four full parts and a full example fit at 360 px without scrolling.
7. `by` with a `source` you opened, or `own: true`. A disputed maker or a much misread model: say so on the card.
8. `seeModel` passes the checker but shows nothing yet; do not use it until the line "Model: ..." is built.
9. Check: `node src/content/courses/validate.js`, add the id to `LIVE` in `tests/modelcards.test.js`, then `LOOK_ONLY='deck model' node e2e/look.mjs <folder>` measures every drawing in nl and en.
10. Read the questions of that micro lesson next to the back: an example with the same case or the same objects as a question gives the answer. Use another case.
11. The example obeys the lesson's own rule (only someone at O teaches, so the example lets nobody at U teach).
12. Look at each card yourself, front and back, 360 px, light and dark: the checker cannot see whether the picture explains the model.
13. Data of `src/ui/modelworld.js`; every name is a label `{ nl, en }` unless it says otherwise:
   - `triangle`: `inside`, `sides` (exactly 3: left, right, base), `under` (3, may be left out), `note`. Three equal conditions without an order.
   - `fronts`: `clear`, `high`, `cold`, `warm`, `coldFront`, `warmFront`, `showers`, `drizzle`, `move`. The geometry is fixed; the weather moves to the right.
   - `plume`: `y`, `from`, `to`, `narrow`, `wide`, `line`, `half`, `most`, and `days`: two or more lists of five numbers from 0 to 100, low to high (5, 25, 50, 75 and 95 percent). The bands must be wider at the end than at the start.
   - `circuit`: `lungs`, `right`, `left`, `body`, `poor`, `rich`, `note`. `right` is the right half of the heart and stands on the left.
   - `dots`: `total` (a number, whole rows of 20, at most 1,000), `groups` (exactly 2: `on` a number, `label`, `count`), `note`. `count` begins with the number `on`.
   - `distances`: `sats` (exactly 3), `distance`, `also`, `spot`, `fourth`.
   Do not write "dark" or "light" for a colour: the dark theme turns them round.

## Data of the shapes in `modellean.js`

`L` is a pair `{ nl, en }`; a number or a plain string is the same in both languages. Every shape refuses wrong data with a message that names the field. Copy the card in the last column.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `loop` with 5 | Numbered ring, first step on top | `steps` (5 L, a word of at most 11 letters) | `eng.flow.toc.steps` |
| `clocks` | Ticks on one scale, one long bar below | `unit`; `clocks` [{ `name` L, `who` L, `every` }]; `whole` { `name`, `value`, `wait` }; `note` L | `eng.flow.takt.lead` |
| `piles` | Yamazumi: heights, takt line, part above takt and room worked out | `unit`; `takt`; `piles` (4 lists of times, bottom up; one total above takt, one below); `line`, `over`, `room`, `task`, `station` L | `eng.flow.balance.yamazumi` |
| `rope` | Drum, buffer, rope | `neck`, `drum`, `buffer`, `rope`, `release` L | `eng.flow.toc.subordinate` |
| `costs` | fall / x, rise * x and their sum; lowest point worked out, must lie between 15 and 70 on an axis of 100 | `fall`, `rise`; `x`, `y`, `falling`, `rising`, `total`, `best` L | `eng.flow.batch.eoq` |
| `wheel` | Slices clockwise from the top, a dark wedge per changeover | `slices` [{ `name` text, `run`, `change`, `slow` }], all runs and changes together 100; `round`, `time` L; `legend` (3 L: every turn, slow, changeover) | `eng.flow.wheel.wheel` |
| `fromto` | 3 by 3 table, row to column, shortest round worked out | `names` (3 L); `minutes` (3 rows of 3, `null` from a name to itself); `long` (from this number on in colour); `from`, `to`, `round` L | `eng.flow.wheel.matrix` |
| `network` | Boxes 1 to n with a time, arrows left to right | `unit`; `tasks` [{ `time`, `at` [column 0 to 3, row 0 to 2], `after` [task numbers from 1] }]; `task`, `time`, `before` L | `eng.flow.precedence.diagram` |
| `scenes` | Small numbered scenes, two by two | `panels` [{ `scene` work, link, path or teach; `label` L; `note` L or left out }] | `eng.improve.system.rules` |
| `contrast` | Is / is not / distinction, 4 rows | `columns` (3 L); `rows` (4 of { `label` L, `cells` 3 L or left out }): fill in one row, more goes over 10 labels | `eng.improve.isisnot.distinction` |
| `a3` | Landscape sheet in two halves, boxes numbered in reading order | `halves` (2 of { `head` L, `boxes` [{ `label` L, `sketch` words, bars, goal, bones, gantt or trend, `part` }] }), the parts of a half together 100 | `eng.improve.a3.sheet` |
| `timeline` | Three zones, the middle one in numbered days, one bar a line | `zones` (3 of { `label` L, `slots` }); `bars` [{ `from`, `to` in slots, `label` L }] | `eng.improve.kaizen.shape` |
| `ladder` | Steps down, a dashed temporary box beside some | `steps` (at most 9 of { `mark` text, `label` L }); `aside` { `from`, `to` in steps from 0, `label` L } | `eng.improve.8d.steps` |
| `sieve` | Funnel to the point of cause, 5 whys below | `wide`, `steps` (2 L), `place`, `whys`, `root` L | `eng.improve.breakdown.gap` |

## Data of the shapes in `modelquality.js`

Numbers are written with a comma in Dutch and a point in English by the shape itself; give them as numbers, never as text. A number that follows from another one is worked out.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `bells` | Two equal bells between two limits, the second one moved | `limits` (standard deviations from the middle to a limit, at least 4), `shift`; `lsl`, `usl`, `short`, `long` L; what is left is worked out | `eng.quality.sigma.shift` |
| `choice` | Tree of two questions, four outcomes | `branches` (2 of { `label` L, `leaves` (2 of { `when`, `label` L }) }) | `eng.quality.chartchoice.tree` |
| `legs` | One problem, two ladders with the same question on every step | `top`, `why` L; `times` (3 to 5); `legs` (2 of { `head`, `end` L }) | `eng.quality.eightd.whys` |
| `band` | Ruler with the tolerance band; unequal tolerances put the nominal off the middle | `nominal`, `plus`, `minus`, `digits`, `unit`; `name`, `lsl`, `usl`, `field`, `out` L | `eng.quality.tolerance.nominal` |
| `corner` | Two tolerances end to end, and as the sides of a right angle, on one scale | `sides` (2 numbers, the short one at least half of the long one), `digits`, `unit`; `worst`, `rss` L | `eng.quality.stackup.rss` |
| `histos` | Three histograms between the same two limits | `panels` (3 of { `label` L, `bars` (counts above 0, at least 7, as many in each) }); `lsl`, `usl`, `x` L | `eng.quality.datatools.histogram` |
| `zones` | Traffic light over the tolerance, with the stop rules | `red`, `yellow`, `green`, `lsl`, `usl`, `half`, `then` L; `stops` [{ `signs` red, yellow or green, `label` L }] | `eng.quality.spcpractice.precontrol` |

## Data of the shapes in `modelplan.js`

`L` is a pair `{ nl, en }`. What follows from other numbers is worked out by the shape. A step of the shared `stairs` may have a `sub` (L): a small line below its name.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `activity` | The box of one activity, float in the middle | `es`, `dur`, `lf` (numbers); `unit`, `esName`, `efName`, `lsName`, `lfName`, `durName`, `float`, `forward`, `backward` L | `pm.plan.network.backward` |
| `crashfast` | Two tasks three times on one scale: planned, crashed, overlapped | `first`, `second` ({ `name` L, `weeks` }); `shorter`, `overlap` (weeks); `unit`, `earlier`, `planned`, `crash`, `fast`, `overlaps` L | `pm.plan.compress.two` |
| `hill` | Leaning hill, top at the most likely, dashed line at the PERT average | `o`, `m`, `p` (numbers, rising); `unit`, `oName`, `mName`, `pName`, `mean` L | `pm.plan.estimate.range` |
| `scurve` | Chance of being done by a date, with P50 and P80 | `mean`, `sd` (P80 must land on a whole number); `x`, `y` L | `pm.plan.spread.confidence` |
| `pooled` | Margin per task above, one buffer at the end below | `tasks` [{ `with`, `without` }], `share` (0 to 1); `unit`, `before`, `after`, `task`, `margin`, `buffer` L | `pm.plan.chain.buffer` |
| `fever` | Buffer used against chain done, three colours | `amber`, `red` ([border at 0%, at 100%]); `path` [[done, used]]; `x`, `y`, `green`, `orange`, `halt` L | `pm.plan.chain.fever` |
| `raci` | Table of three people, one A a row | `people` (3 L); `rows` [{ `what` L, `letters` (3) }]; `legend` (4 L: R, A, C, I) | `pm.plan.raci.letters` |
| `overload` | Hours a week, the part above the line in colour | `hours` (at most 5), `available`; `unit`, `week`, `line`, `over` L | `pm.plan.capacity.histogram` |
| `horizon` | Four small packages near, two rough blocks far | `near`, `pack`, `moment`, `far`, `rough` L; `blocks` (2 L) | `pm.plan.control.rolling` |
| `fivefold` | One risk, five boxes around it | `ways` (5 of { `name`, `does` L }, clockwise from the top) | `pm.plan.riskvalue.respons` |

## Data of the shapes in `modelrun.js`

`L` is a pair `{ nl, en }`. Counts, sums, the median and the effect are worked out by the shape.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `mesh` | Two teams, a line for every pair | `teams` (2 sizes, 2 to 6); `people`, `lines`, `formula` L | `pm.run.workstreams.split` |
| `earned` | Planned, earned and spent over time, SPI and CPI below | `weeks`, `now`; `pv` (weeks + 1), `ev`, `ac` (now + 1), from 0 and never falling, `ev` the lowest; `y`, `x`, `today`, `planned`, `earned`, `spent`, `behind`, `over` L | `pm.run.earned.read` |
| `road` | A road with two edges, the forecast crosses one | `tolerance`, `path` (inside), `forecast` (outside); `edge`, `plan`, `now`, `forecastName`, `report`, `board` L | `pm.run.exception.eac` |
| `transplant` | A tree dug loose, then moved; members apart, then at one table | `members` (2 to 6); `dig`, `move`, `talk`, `then` L | `pm.run.steerco.nemawashi` |
| `cart` | A cart with its load and parcels on top | `parcels` (2 to 5); `agreed`, `added`, `nobody` L | `pm.run.scope.goal` |
| `boat` | A cloud that may rain, a boat with water in it | `happens` L; `sides` (2 of { `name`, `when`, `list` L }) | `pm.run.issues.log` |
| `room` | One room, boards on three walls | `walls` (3 L: goal, plan, problems); `name` L | `pm.run.tiers.feedback` |
| `runchart` | Weekly dots, the median of the baseline, the run after the change | `before`, `after` (at least 6, all under the median); `baseline`, `changed`, `median`, `row`, `shift`, `time` L | `pm.close.runchart.limits` |
| `doubleloop` | Three boxes, a short and a long way back | `rule`, `action`, `result`, `single`, `double` L | `pm.close.lessonbank.loops` |
| `did` | Two lines and where yours would have ended without the project | `yours`, `other` ([before, after]; both fall, yours more); `mine`, `theirs`, `without`, `before`, `after`, `effect` L | `pm.close.attribution.did` |
| `sunk` | Paid money under water, two equal choices ahead | `spent`, `gone`, `today`, `choose` L; `ways` (2 L) | `pm.close.stop.money` |
| `fourl` | Four boxes, a word and what goes in it | `boxes` (4 of { `word`, `ask` L }) | `pm.close.formats.tension` |
| `nps` | The scale from 0 to 10 in three groups, the sum below | `scale`, `sum` L; `groups` (3 of { `from`, `to`, `name` L }: 0-6, 7-8, 9-10) | `pm.close.evaluation.limits` |

## Data of the shapes in `modelportfolio.js`

`L` is a pair `{ nl, en }`. Sums, products, totals and what goes over a limit are worked out by the shape. A benefits map uses the shared `stairs`, the iron law `dots`.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `patches` | A goal, three projects with a stitched seam between them, one project outside | `goal` L, `from`, `to` (percent, falling); `programme`, `seam`, `outside` L; `projects` (3 L) | `pm.portfolio.programme.dependencies` |
| `landings` | Three blocks on one scale of months: building, a review, in use | `tranches` (3 of { `name` L, `length` in months }); `build`, `use`, `review`, `month` L | `pm.portfolio.msp.benefits` |
| `merge` | Three paths into one milestone, the chances multiplied | `paths` (3 of { `name` L, `chance` 1 to 99 }); `milestone`, `all`, `late` L | `pm.portfolio.dependencies.merge` |
| `glass` | Points on one group stacked, the part above the limit in colour | `group`, `points`, `limitName` L; `layers` [{ `name` L, `points` 1 to 3 }]; `limit` (below the sum) | `pm.portfolio.tranches.review` |
| `capline` | Ranked projects, the line where the days run out | `items` [{ `name` text, `value` thousands a year, `days` }], highest value a day first; `capacity`; `total`, `perDay`, `days`, `line`, `waits` L | `pm.portfolio.prioritise.saynot` |
| `capmatrix` | People down, projects across, an overbooked row in colour | `projects` (3 texts); `people` (2 or 3 of { `name` L, `days` (3), `free` }); `note`, `asked`, `free`, `conflict` L | `pm.portfolio.capacity.availability` |
| `leak` | Months below the line before go-live, above it after | `monthly` (thousands), `wait`, `months` (at most 6); `month`, `notLive`, `live`, `lost` L | `pm.portfolio.costofdelay.cod` |
| `buckets` | The mandatory part off a budget, the rest over three buckets | `total`, `fixed` (millions); `mandatory`, `rest` L; `parts` (3 of { `name` L, `pct` }, together 100) | `pm.portfolio.balance.zombies` |
| `stagegates` | Five gates from top to bottom, four ways out at one of them | `gates` (5 L), `at` (1 to 3, counted from 0); `phase`, `go`, `kill`, `hold`, `recycle` L | `pm.portfolio.gates.authority` |
| `boardpage` | One page with the decision on top, an appendix behind it | `appendix`, `decision`, `why`, `choices`, `recommend`, `nothing` L | `pm.portfolio.boardroom.prewire` |

## Data of the shapes in `modelrel.js`

`L` is a pair `{ nl, en }`. Percentages, sums and the lowest year are worked out by the shape; a decimal gets a comma in Dutch.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `loadfit` | Two hills on one scale of force, apart when new, overlapping after years | `load`, `fresh`, `worn` ({ `mean`, `sd` }, 0 to 100); `fresher`, `later`, `loadName`, `strength`, `overlap`, `x` L | `eng.reliability.mechanisms.load` |
| `rbd` | Two machines in a row and side by side, with both totals | `a`, `b` (percentages); `series`, `parallel`, `block`, `both` L | `eng.reliability.redundancy.parallel` |
| `riskmatrix` | 5 by 5, chance to the right, consequence upwards, the product in each cell | `from` (filled from this score on); `same` (two cells [chance, consequence] with one score below `from`); `x`, `y`, `high`, `twin` L | `eng.reliability.criticality.matrix` |
| `survival` | Falling line e^(-t / MTBF) up to three times the MTBF | `mtbf`; `x`, `y`, `name` L | `eng.reliability.mtbf.const` |
| `econlife` | Purchase per year falls, running rises, the lowest total marked | `price`, `first` and `grow` (running cost in year 1 and its yearly rise), `from`, `to` (years, the lowest one inside); `x`, `y`, `own`, `run`, `total`, `best` L | `eng.reliability.lcc.replace` |
| `margin` | What a machine can do sags and is lifted by upkeep, above the need | `can`, `low`, `need` (falling); `unit`, `canName` (one line of 20 letters), `needName`, `room`, `upkeep`, `x` L | `eng.reliability.functions.case` |
| `taskask` | Three questions down, four ends; the first one leaves on no | `ask` (3 L), `out` (4 L), `yes`, `no` L | `eng.reliability.rcm.task` |
| `downtime` | One stop to scale, waits and repair, two availabilities below | `mtbf`; `waits` [{ `name` L, `hours` }], `repair` { `name`, `hours` }; `unit`, `inherent`, `whole` L | `eng.reliability.availability.lever` |
| `payoff` | Risk before, after and removed against the yearly cost, on one scale | `before`, `after`, `cost` (less than is removed); `unit`, `now`, `then`, `removed`, `costName`, `verdict` L | `eng.reliability.riskbased.case` |

With three layers under water the lowest second line of `iceberg` has at most 23 characters.

## Data of the shapes in `modelsecure.js`

Labels are `{nl, en}`.

| Shape | `draw` |
|---|---|
| `triad` | `{top, left, right}`, each `{name, ask}`: three corners of one kind |
| `conduits` | `{office, dmz, plant, cell, safety, conduit}`: zones and the pipes between them |
| `cycleback` | `{phases (4), back}`: clockwise, one arrow back to the first |
| `threeroles` | `{machine, roles (3 of {name, does})}` |
| `reportline` | `{early, notify (hours), aware, hours, earlyName, notifyName, finalName, finalWhen}`: the two hours on one scale |

## Data of the shapes in `modelshop.js`

Labels are `{nl, en}`; numbers are plain numbers, and the drawing works out what follows.

| Shape | `draw` |
|---|---|
| `gatecatch` | `{without, with, mistake, gate, defect, none}` |
| `riskgraph` | `{heads (4), severity (2), often (2), escape (2)}`: the letters a to e follow from ISO 13849-1 |
| `escapes` | `{made (ppm), caught (%), dots, madeName, checkName, outName}`: what gets through must be whole dots |
| `scancycle` | `{ms, read, run, write, scan, per}`: 1000 / ms must be whole |
| `automap` | `{x, y, auto, people, weigh, labour, quality}` |
| `taylor` | `{n, speed, life, marks, from, to, x, y}`: V times T to the n is C |
| `toolopt` | `{n, speed, life, cut (min at speed), rate (per hour), change (min), edge (per edge), from, to, x, y, machine, swap, tool, total, best}` |
| `weldpaper` | `{steps (4 of {name, note}), welder {name, note?}, weld}` |

## Data of the shapes in `modelplant.js`

`L` is a pair `{ nl, en }`. Every shape refuses wrong data with a message that names what is wrong.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `whoruns` | Three layers by three models, your part shrinking to the right | `layers` (3 L); `columns` (3 text); `mine` (3 numbers from 0 to 3, each smaller); `you`, `them` L | `eng.itbasics.saas.shared` |
| `recovery` | One failure on a line of time to scale, the two limits below | `rpo`, `rto`; `lost` (at most `rpo`), `down` (at most `rto`); `unit`, `last`, `fail`, `up`, `gone`, `still`, `rpoName`, `rtoName` L | `eng.itbasics.backup.cost` |
| `copies` | A house with the copies inside, one outside, three counted numbers | `copies` (3 of { `name` L, `on`: `disk` or `tape`, `away` }; two kinds or more, exactly one away); `building` L; `counts` (3 L) | `eng.itbasics.backup.rule` |
| `keys` | Two tables and an arrow from the foreign key to the primary key | `one` { `name` L, `heads` (2 L), `rows` }; `many` { `name`, `heads` (3), `rows` }; `pk`, `fk` L | `eng.itbasics.tables.oneplace` |
| `joinrows` | Two tables, the result below, the row that drops out | `left` { `name`, `heads`, `rows` of [key, number] }, `right` { `name`, `heads`, `rows` of [key, name] }; `result`, `before`, `gone`, `unit` L | `eng.itbasics.sql.join` |
| `fanout` | A grid of stops by operators, the real sum and the joined sum | `operators` (2 or 3 text); `stops` (2 to 4 numbers); `rowsName`, `stopName`, `opName`, `real`, `joined`, `unit` L | `eng.itbasics.datamodel.fanout` |
| `mailtray` | Above the sender waits, below the messages wait in a queue | `waiting` (1 to 5); `sender`, `receiver` text; `sync`, `async`, `waits`, `goes`, `down`, `queue` L | `eng.itbasics.integration.queue` |
| `semver` | A version number cut in three, the next number of each kind | `version` (3 whole numbers); `names` (3 text); `what` (3 L); `next` L | `eng.itbasics.releases.version` |
| `sixchecks` | One record and six checks, two by three | `record` L; `checks` (6 of [sign, name L]; signs `empty`, `twice`, `clock`, `range`, `target`, `differ`) | `eng.industry40.dimensions.measure` |
| `chainclock` | Five steps with their clock, the age at the meeting | `steps` (5 of [name L, hour], in time order); `meet` (after the last step); `meeting`, `age`, `unit` L | `eng.industry40.pipeline.latency` |
| `elt` | Two orders of extract, load, transform, the platform framed | `ways` (2 of [name, order]; order starts with `e` and has `t` and `l`); `platform`, `raw` L | `eng.industry40.pipeline.elt` |
| `stores` | Shelves, a pool, shelves over a pool | `three` (3 of [name L, note L]) | `eng.industry40.pipeline.store` |
| `feeds` | The real line and three models: no data, once, all the time | `real` L; `rows` (3 of [name L, `none`, `once` or `live` in that order, note L]) | `eng.industry40.twin.kinds` |
| `star` | A fact table with four dimensions around it | `fact`, `events`, `dim` L; `dims` (4 L) | `eng.industry40.powerbi.star` |
| `overfit` | The same dots with a straight line and a line through every dot | `seen` (more than 2), `fresh` (more than 2 points from 0 to 100, inside the range seen, further from the chasing line than from the straight one); `calm`, `chase`, `seenName`, `freshName`, `miss` L | `eng.industry40.ml.overfit` |

## Data of the shapes in `modelit.js`

`L` is a pair `{ nl, en }`. Sums, points, quotients and hours left over are worked out by the shape; every shape refuses wrong data.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `bins` | The effort as one block, three bins to scale, the fourth outside it | `must` (at most 60), `could`; `names` (4 L); `most`, `about`, `rest`, `reserve`, `effort` L | `pm.itproject.mvp.term` |
| `thinslice` | Five steps, once a thin bar through all, once half of each with gaps | `steps` (5 L); `thin`, `half`, `through`, `stuck` L | `pm.itproject.mvp.whole` |
| `irontwin` | The same triangle twice, filled corners are fixed | `corners` (3 L: top left, top right, bottom); `views` (2 of { `name` L, `fixed` (1 or 2 corner numbers from 0) }); `fixed`, `moves` L | `pm.itproject.scopegov.reserve` |
| `weigh` | Weight times score, added up, for one party | `rows` (4 of { `name` L, `weight`, `score` 1 to 5 }), weights together 100; `weight`, `score`, `points`, `total`, `first`, `then` L | `pm.itproject.selection.matrix` |
| `sift` | Names as dots, fewer after the RFI and the RFP | `long` (8 to 10), `short`; `longName`, `rfi`, `shortName`, `rfp`, `choice`, `out` L | `pm.itproject.selection.demo` |
| `golive` | Three sites that switch on one day, or one after another | `big`, `phased` (3, rising), 0 to 100; `bigName`, `phasedName`, `pilot`, `link`, `old`, `fresh` L | `pm.itproject.rollout.timing` |
| `vee` | Three asks on the left, the test of each at the same height on the right | `left`, `right` (3 L, top down); `build`, `ask`, `check` L | `pm.itproject.uat.keyusers` |
| `fitgap` | Four steps beside four, one differs, four answers | `steps` 4, `gap` (0 to 3); `ways` (4 L); `yours`, `standard`, `fit`, `gapName` L | `pm.itproject.fitgap.custom` |
| `lastway` | A weekend as a ruler of hours with the last way back | `freeze`, `ponr`, `shift` (hours from the start of day 1), `restore` (hours, ends before the shift); `days` (3 L); `freezeName`, `ponrName`, `restoreName`, `shiftName`, `hours`, `back`, `spare` L | `pm.itproject.cutover.clock` |
| `ratio` | WSJF for two jobs, the highest goes first | `jobs` (2 of { `name` L, `value`, `time`, `risk`, `size` on 1, 2, 3, 5, 8, 13, 20 }), the lowest of each is 1; `value`, `time`, `risk`, `cod`, `size`, `first` L | `pm.scaled.wsjf.scale` |
| `setbased` | Three options in time, one drops out at each test | `out` (the 2 that drop out, 0 to 2, in order); `option`, `test`, `drop`, `pick` L | `pm.scaled.longlead.purchasing` |
| `waterfall` | Fixed, sprints, fixed, and a way back that is crossed out | `water`, `scrum`, `fall`, `waterNote`, `scrumNote`, `fallNote`, `lost` L | `pm.scaled.hybridgov.ownership` |
| `mirror` | Three departments and the three parts they build | `org`, `system`, `dept`, `part`, `much`, `little`, `seam` L | `pm.scaled.descale.links` |
| `horizons` | Three hills in time, the old systems as a falling dashed line | `hills` (3 L); `value`, `old`, `now`, `time` L | `pm.scaled.budgets.rails12` |

## Data of the shapes in `modelproject.js`

`L` is a pair `{ nl, en }`. Every shape refuses wrong data with a message that names the field. Three layers under water now fit in the shared `iceberg`.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `trustsum` | A sum above a fraction line, one box below | `result` L; `top` (3 L); `bottom`, `note` L | `pm.consult.trust.equation` |
| `seesaw` | Two beams, the load slides to the low end; a third case under a line | `left`, `right`, `load` L; `tilts` (2 of { `name` L, `down` 0 or 1 }); `third`, `note` L | `pm.consult.pricing.forms` |
| `shares` | One bar a role, split between two parties | `ask`, `client`, `you` L; `roles` (3 of { `name` L, `part` 0 to 100, your share; `note` L }) | `pm.consult.roles.block` |
| `helpers` | Three blocks with an icon, the last one marked as the start | `start` L; `roles` (3 of { `icon` shop, doctor or walk, `name`, `does` L }) | `pm.consult.roles.schein` |
| `leverage` | One on top of five, and a day rate split in paid and kept | `top`, `base` L; `rate` over `pay` (numbers); `day`, `paid`, `kept` L, each with its number in the text | `pm.consult.scale.leverage` |
| `gates` | Four gates in a row down a road, the first shut one stops you | `gates` (4 of { `name`, `ask` L, short }); `shut` 0 to 3; `mark` L | `pm.stuck.diagnose.kinds` |
| `cynefin` | Four areas with wavy borders, disorder in the middle | `complex`, `complicated`, `chaotic`, `clear` ({ `name`, `act` L }); `middle` L | `pm.stuck.cynefin.chaos` |
| `tug` | A rope pulled both ways, the knot in the middle | `sides` (2 of { `team`, `goal` L }); `knot`, `suffer` L | `pm.stuck.turf.clash` |
| `triple` | Three sources in a triangle around one question | `sources` (3 L: paper, what you see, what people say); `middle`, `note` L | `pm.stuck.facts.triangulate` |

## Data of the shapes in `modelearth.js` (map) and `modelclimate.js` (climate)

Every name is a label `{ nl, en }` unless it says otherwise. What is drawn to scale is worked out from the numbers. Copy the card in the last column.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `latitude` | Northern half of the globe from the side, parallels and cities | `parallels` (numbers 0 to 89); `cities` [{ `name`, `lat` (one of the parallels), `dx` from the middle, `below`, `beside` (name right of the globe) }]; `equator`, `pole`, `west`, `east` | `world.earth.globe.latitude` |
| `mercator` | Two squares on two maps, and one patch at five latitudes | `ratio` (area), `middle` (latitude of the small one), `latitudes` (5); `left`, `right` ({ `name`, `year` } text); `greenland`, `africa`, `patch` | `world.earth.projection.choose` |
| `onezone` | Sun path, a clock at 12.00 and the time of the highest sun, three places | `zone` (longitude of the clock); `places` (3 of { `name`, `lon` }); `clock`, `top`, `west`, `east` | `world.earth.projection.time` |
| `passages` | Five bars on one scale, filled where there is no way round | `list` (5 of { `name`, `oil`, `blocked` }); `none`, `round`, `unit` | `world.earth.chokepoints.gulf` |
| `detour` | One question, two chains of three, two knobs | `ask`, `knobs`; `yes`, `no` ({ `head`, `steps` (3) }) | `world.earth.chokepoints.price` |
| `lenses` | Four boxes, two by two, a question each | `four` (4 of { `head`, `ask`, `who` text }) | `world.earth.lens.use` |
| `tilt` | The Earth on two sides of the sun, same lean | `tilt`, `lat` (degrees); `sun`, `axis`, `equator`, `june`, `december`, `summer`, `winter`, `here` | `world.earth.zones.seasons` |
| `aircell` | Air up at 0, down at 30, a cut to 60 degrees | `equator`, `thirty`, `up`, `down`, `forest`, `desert` | `world.earth.zones.belts` |
| `blanket` | Two columns, the height where heat leaves | `before`, `after`, `sun`, `heat`, `escape`, `ground` | `world.earth.greenhouse.more` |
| `bath` | Tap, bath and drain; the streams on scale | `tap`, `drain` (numbers); `emissions`, `air`, `sinks`, `rises` | `world.earth.greenhouse.bath` |
| `polder` | Cut from sea to river with NAP | `sea`, `dune`, `polder`, `peat`, `pump`, `dike`, `river`, `nap` | `world.earth.delta.soft` |
| `searise` | Two ranges on a ruler of 250 cm | `bars` (2 of [low, high]); `title`, `unit`, `low`, `high`, `to`, `chance` | `world.earth.delta.rise` |
| `sorts` | Three kinds of statement with a sign | `three` (3 of { `sign` measured, expected or chosen, `head`, `how`, `ask` }) | `world.earth.outlook.sort` |

## Data of the shapes in `modelresources.js` and `modelpeople.js` (world.earth)

Every name is a label `{ nl, en }` unless it says otherwise. Each shape refuses wrong data.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `reserve` | What is in the ground, the part that pays, the output | `ground`, `reserve`, `pays`, `rest`, `shift`, `output`, `note`; sizes say nothing | `world.earth.sources.reserve` |
| `digproc` | Two bars per material, mined and processed | `dig`, `proc`, `more`, `china`, `guinea`; `rows` (4) of `name`, `land` ('china' or 'guinea'), `year`, `dig`, `proc` (0 to 100), `over` | `world.earth.critical.where` |
| `chain` | Four steps with a share each | `head`, `none`; `links` (4) of `name`, `share` (0 to 100 or null), `year`, `pre` | `world.earth.critical.why` |
| `faultcut` | The ground before and after extraction | `before`, `after`, `other`, `salt`, `sand`, `depth`, `fault`, `less`, `note` | `world.earth.scarcity.close` |
| `barrels` | Two barrels, the used part to scale | `nature`, `used`, `left`; `barrels` (2) of `name`, `used` (0 to 100) | `world.earth.scarcity.water` |
| `stockgap` | Stock against switching time, four questions | `stock`, `switch` (longer, at most 26 weeks); `stockName`, `switchName`, `stop`, `weeks`, `made`; `ask` (4) | `world.earth.curse.risk` |
| `knockon` | Five boxes in a row and one side effect | `steps` (5), `side` | `world.earth.curse.curse` |
| `split` | One bar in pieces to scale | `head`; `parts` (2 to 7) of `name`, `n` (percentages make 100; with `count: true` thousands of people) | `world.earth.curse.manage`, `world.earth.migration.kinds` |
| `grid` | Town and city in cells of 1 km² | `cells` (6 strings of 8: S city, T town), `cityPer`, `townPer`; `city`, `town`, `rural`, `border`, `cell`, `cityN`, `townN` | `world.earth.population.define` |
| `transition` | Births and deaths in four periods, a sketch | `births`, `deaths` (9 numbers, 0 to 10); `birth`, `death`, `growth`, `time`, `note` | `world.earth.ageing.why` |
| `pushpull` | Here and there, three hurdles, scales | `here`, `there`, `weigh`; `plus` (2), `minus` (2), `barriers` (3) | `world.earth.migration.paradox` |
| `departed` | Four percentage bars | `head`, `who`; `rows` (4) of `name`, `pct` | `world.earth.migration.both` |
| `stacks` | Two years by age group | `old`, `mid`, `young`, `per`; `years` (2) of `year` (text), `old`, `mid`, `young` in millions | `world.earth.demography.ratio` |
| `homes` | One household or as many as there are people | `people` (2 to 4); `left`, `right`, `leftN`, `rightN` | `world.earth.demography.births` |
| `variants` | Three equal columns, each with a name | `heads` (3 texts); `net`, `ratio`, `people`; `cols` (3) of numbers `net`, `ratio`, `people` | `world.earth.demography.places` |
| `fan` | Counted line and forecast with margins | `past` [year, millions]; `ahead` [year, middle, 67% low, high, 95% low, high]; `unit`, `made` (which forecast), `counted`, `expected`, `inner`, `outer` | `world.earth.demography.forecast` |

`lenses` (map) takes an optional `note` under its four boxes; `who` may then be `''`.

## Data of the shapes in `modeltalk.js`

`L` is a pair `{ nl, en }`. A label must stand in the lesson or on the back.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `berg` | A small iceberg with two layers | `above`, `below` ({ `label`, `note` } L) | `pm.negotiate.interests.position` |
| `zopa` | Two price bars that overlap (the zone), and two that do not; BATNA leads to your limit | `batna`, `you`, `them`, `floor`, `zone`, `theirs`, `none`, `price` L | `pm.negotiate.batna.theirs` |
| `concede` | Drops on one scale, each smaller, ending above the walk-away line; `note` points at the last step | `open`, `floor`, `note` L; `steps` (3 of { `size`, `label` L }, each smaller) | `pm.negotiate.concede.pattern` |
| `cakes` | A small cake cut in two, a bigger one below | `claim`, `you`, `them`, `cut`, `trade`, `create`, `bigger` L | `pm.negotiate.package.value` |
| `tree` | Yes in the roots, no as the trunk, three branches | `offers` (3 L), `third`, `no`, `clear`, `first` L | `pm.negotiate.no.yesnoyes` |
| `modes` | Two axes, four corners and one in the middle | `y`, `x`, `competing`, `collaborating`, `compromising`, `avoiding`, `accommodating` L | `pm.negotiate.assert.modes` |
| `prep` | Sheet: five lines, your column filled, theirs with question marks and `note` below it | `you`, `them`, `note` L; `rows` (5 L) | `pm.negotiate.prepare.sheet` |
| `anchor` | An anchor hangs at the first number on a line, later estimates are pulled back to it | `first`, `guesses`, `axis`, `note` L | `pm.negotiate.anchor.anchor` |
| `bridge` | A golden bridge over water, three numbered things below | `from`, `to` L; `planks` (3 L) | `pm.negotiate.escalate.bridge` |
| `quartiles` | Real score and own estimate per quarter, numbers on the outer two | `actual`, `guess` (4 numbers, 0 to 100); `y`, `low`, `high`, `real`, `own` L | `pm.outside.humility.trap` |
| `lookback` | From the failed end back to today, three notes | `notes` (3); `failed`, `now`, `back`, `why`, `note` L | `pm.outside.fail.premortem` |
| `cloud` | Earlier projects as dots, this plan as a mark on the same scale | `x`, `plan`, `group` L; `dots` (numbers 0 to 100), `at` | `pm.outside.estimates.reference` |
| `doors` | A swing door with two arrows and a door without a handle with one | `doors` (2 of { `name`, `note` L }) | `pm.outside.decide.doors` |

## Data of the shapes in `modelperftalk.js`

`L` is a pair `{ nl, en }`. A label must stand in the lesson or on the back.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `talktable` | Two people at a table with the number on it, one thought cloud above you | `fact`, `guess`, `view`, `you`, `other` L | `perf.conversation.purpose.split` |
| `talkround` | Three steps in a ring, a dashed way back to the first | `facts`, `factsAsk`, `cause`, `causeAsk`, `deal`, `dealAsk`, `next` L | `perf.conversation.dialogue.agreement` |
| `talkrepeat` | Two rows of eight weeks: one coloured, five coloured | `once`, `note`, `again`, `agree`, `weeks` L | `perf.conversation.dialogue.cause` |
| `talkfork` | A stuck talk in the middle, four signed ways out | `stuck` L; `ways` (4 L: on, look, stop, two of you) | `perf.conversation.stuck.boss` |
| `talksign` | Five signposts, a dashed line under the first (yours) | `signs` (5 of [subject L, who L]) | `perf.conversation.person.handover` |
| `talkfocus` | A falling line from the task to the person, a sentence at each end | `help`, `note`, `attention`, `task`, `self`, `taskSay`, `selfSay` L | `perf.conversation.task.work` |
| `talkpast` | Six weeks before and six now of one crew, another crew crossed out | `title`, `before`, `now`, `other` L; `values` (12, the last six all above the first six) | `perf.conversation.teamnumbers.past` |
| `talkloop` | Ring of number, crew and action with four numbered breaks | `number`, `crew`, `act` L; `breaks` (4 L, along the ring: to the crew, at the crew, to action, back to the number) | `perf.conversation.nohelp.reasons` |
| `talktally` | An observation sheet, filled in: strokes, first words, yes or no | `title`, `quote`, `yes`, `no` L; `rows` (3 L); `who` (2 L, the first talks most) | `perf.conversation.coach.look` |
| `talkaction` | A vague action, three open questions, and what was filled in behind each | `vague` L; `fields`, `filled` (3 L) | `perf.conversation.owner.arrange` |
| `talkstool` | A stool: a yes on three legs | `seat` L; `legs` (3 of [name L, question L]) | `perf.conversation.agree.no` |
| `talkdetour` | A road with a block and a dotted way round | `now`, `goal`, `block`, `detour` L | `perf.conversation.agree.if` |
| `talknet` | All lines from you, against a line between each pair of the team | `chase`, `each`, `you` L | `perf.conversation.peers.back` |

## Data of the shapes in `modelagile.js`

`L` is a pair `{ nl, en }`. Every shape refuses wrong data with a message that names the field.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `falls` | Five phases stepping down with one eye at the end, three short rounds with an eye each | `waterfall`, `rounds`, `cycle` L; `phases` (5 L) | `pm.agile.whyagile.rounds` |
| `balance` | Four pairs, the left side heavier | `more`, `also` L; `rows` (4 of 2 L) | `pm.agile.whyagile.lean` |
| `scrum` | List, sprint with the daily round, increment | `backlog`, `sprint`, `daily`, `increment` L | `pm.agile.scrumbasics.sprint` |
| `around` | Three roles around one goal | `goal` L; `roles` (3 of 2 L) | `pm.agile.scrumbasics.factory` |
| `ruler` | A frame with four meetings and their longest time | `sprint`, `note` L; `events` (4 of { `name`, `time` L, `hours` }) | `pm.agile.events.planning` |
| `commits` | Three boxes, each with an arrow to the one below | `top`, `bottom` L; `pairs` (3 of 2 L) | `pm.agile.artefacts.increment` |
| `slice` | Two cakes: one layer across, one slice down | `layers` (3 L); `across`, `none`, `down`, `works` L | `pm.agile.refine.mistakes` |
| `storycard` | A card with three lines to fill in | `blanks` (3 of 2 L) | `pm.agile.stories.criteria` |
| `velocity` | Six bars and the band from the lowest to the highest | `values` (6 whole numbers, the lowest at least a third of the highest); `y`, `x`, `band` L | `pm.agile.points.velocity` |
| `joins` | Eight people alone, in pairs, in fours, together | `steps` (4 L) | `pm.formats.session.room` |
| `diamond` | Dots that grow in number, then drop out | `open`, `wide`, `gather`, `narrow`, `choose`, `close` L | `pm.formats.workshop.agenda` |

## Data of the shapes in `modelfluids.js`

Curves and totals follow from the data; wrong data throws. `L` is a `{ nl, en }` label.

| Shape | Picture | Data | Card |
| --- | --- | --- | --- |
| `regimes` | two pipes with velocity arrows and a Reynolds bar | `low`, `high`, `max`, `laminar` L, `turbulent` L, `between` L, `axis` L | laminar and turbulent |
| `moody` | friction factor against Reynolds, log scales | `rough` 3 x `{ k, label L }`, `head`, `laminar`, `x`, `y` L, `spot` `{ re, k }` (computed with Colebrook) | Moody chart |
| `pipesizes` | stacked bars: purchase and pump power per size | `power`, `sizes` 4 x `{ name, bore, pipe }`, `unit`, `pipe`, `pump`, `best` L; pump cost goes with bore^-5 | economic diameter |
| `duty` | pump curve, system curve and their crossing | `shutoff`, `a`, `static`, `k`, `bep`, `max`, `pump`, `system`, `staticName`, `duty`, `bepName`, `x`, `y` L | duty point |
| `affinity` | four bars at a lower speed: 1, 1, 2 and 3 powers | `speed` (percent), `speedName`, `flow`, `head`, `power` L | affinity laws |
| `npsh` | waterfall from surface pressure to NPSHa, NPSHr under it | `surface`, `height`, `friction`, `vapour`, `required` (metres), `unit`, `surfaceName`, `heightName`, `frictionName`, `vapourName`, `have`, `needName`, `margin` L | NPSH |
| `wirewater` | what each link passes on, loss in red | `stages` 3 x `{ name L, eff }` (percent), `grid`, `loss` L | wire to water |
| `threeways` | hot pipe in cross section with three kinds of transfer | `conduction`, `convection`, `radiation`, `inside` L | how heat moves |
| `exchange` | temperatures along a counterflow and a parallel exchanger | `hot`, `cold` (inlet temperatures), `ntu`, `counter`, `parallel`, `hotName`, `coldName`, `x` L | counterflow |

## Data of the shapes in `modelprocess.js`

`L` is a pair `{ nl, en }`. Sums, targets, curves and scales are worked out by the shape; every shape refuses wrong data.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `panpipe` | One vessel filled, heated and emptied; below it a pipe with the same readings at two moments | `temps` (3 numbers, rising), `times` (2 text); `pan`, `pipe`, `fill`, `work`, `empty`, `lot`, `same` L | `eng.process.types.continuous` |
| `zoomthree` | The same pump in a block diagram, a PFD and a P&ID | `names`, `steps` (3 L each; the pump is in the second step), `tank` L; `pump`, `exchanger`, `flow`, `temp` text, `valves` (3 text: before, after, side branch), `meter` text of two words | `eng.process.diagrams.streams` |
| `cascade` | Two loops around a valve and a tank; solid is a pipe, dashed a signal | `loops` (2 of { `name`, `what` L }, the outer one first); `setpoint`, `valve`, `tank` L | `eng.process.strategies.cascade` |
| `squeeze` | Three hills under a limit: now, narrower, moved up to three standard deviations | `limit`, `sd`, `narrow` (smaller than `sd`), in percent; `limitName`, `x` L; `rows` (3 L) | `eng.process.variability.squeeze` |
| `massbox` | A box with two streams in and one out, what stays as a level | `in` (2) and `out` (1) of { `name` L, `kg` }, not more out than in; `box`, `stays`, `inName`, `outName` L | `eng.process.mass.balance` |
| `recycle` | A unit with a loop back and a small stream drained from it | `fresh`, `back`, `purge` (smaller than `back` and `fresh`); `unit` (of the numbers), `freshName`, `box`, `outName`, `feed`, `backName`, `purgeName` L | `eng.process.blending.purge` |
| `sankey` | Bands as wide as their number, in on the left, out on the right | `in` (2) and `out` (4, the useful one first) of { `name` L, `value` }, equal sums; `unit` L | `eng.process.pinch.sankey` |
| `pinchcurves` | The hot and the cold composite curve, moved together to `dt` | `hot`, `cold` (streams [from °C, to °C, heat per degree]), `dt`; both heating and cooling must be left over; `x`, `y`, `hotName`, `coldName`, `pinch`, `cool`, `reuse`, `heat` L | `eng.process.pinch.rules` |
| `cubes` | Two cubes to scale, with surface, content and surface per m³ | `edge` (m), `factor` (above 1); `area`, `content`, `per` L | `eng.process.scaleup.cube` |
| `capprofile` | A bar per step with the demand as a line; the lowest and the next one marked | `stages` (4 or 5 of { `name` L, `cap` }, all different), `demand` (between the lowest and the highest); `unit`, `demandName`, `neck`, `next` L | `eng.process.debottleneck.profile` |

## Data of the shapes in `modelspc.js`

`L` is a pair `{ nl, en }`. Curves, limits, sums and signals are worked out by the shape; every shape refuses wrong data.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `targets` | Four targets, two by two: aim off or not, spread small or wide | `shots` (at least 5 [x, y] around 0), `off` [x, y], `wide` [small, large]; `rows`, `cols` (2 L) | `eng.spc.measerror.width` |
| `verdict` | Table of part against verdict, the two mistakes in colour | `judge`, `part` L; `cols`, `rows` (2 L); `cells` (4 L: good passed, good rejected, bad passed, bad rejected) | `eng.spc.attribute.errors` |
| `voices` | A run between its own control limits, customer limits on the same scale | `values` (at least 12, a stable process), `lsl`, `usl`; `lsln`, `usln`, `ucl`, `lcl`, `process`, `customer` L | `eng.spc.limits.short` |
| `wander` | Narrow bells that move, the wide bell of all, Cpk and Ppk below | `groups` (at least 4 of 2 to 5 numbers), `lsl`, `usl`; `short`, `long`, `time`, `lsln`, `usln`, `cpk`, `ppk` L | `eng.spc.ppk.stable` |
| `loss` | The loss curve over the old view of two limits | `lsl`, `target`, `usl` (target in the middle), `marks` (0 to 1); `lsln`, `usln`, `goal`, `y`, `square`, `post` L | `eng.spc.capspec.manager` |
| `runs` | Six small charts, a pattern in each | `panels` (6 of { `kind` shift, trend, cycle, strata, mixture or outside, `values` at least 15, `label` L }) | `eng.spc.patterns.split` |
| `gaugesplit` | A bar split in parts and gauge, the gauge again in two | `sigma` { `part`, `repeat`, `repro` }; `all`, `parts`, `gauge`, `repeat`, `repro`, `fixRepeat`, `fixRepro`, `note` L | `eng.spc.msa.truth` |
| `guard` | A tolerance with a strip of uncertainty on both sides of each limit | `nominal`, `tol`, `u`, `digits`, `unit`; `lsln`, `usln`, `good`, `band`, `bad` L | `eng.spc.uncertainty.guard` |
| `mixing` | The same process charted twice, one or two spindles a subgroup | `a`, `b` (at least 6 subgroups of 4), `stable`; `heads`, `says` (2 L) | `eng.spc.charts.freeze` |
| `cusum` | Single readings, and their upper sum below | `readings` (at least 12, in sigma), `k`, `h`; `raw`, `target`, `sum`, `limit`, `signal` L | `eng.spc.smallshift.cusum` |
| `ewma` | Single readings, their weighted average and the weights | `readings`, `lambda`; `raw`, `target`, `average`, `limit`, `weights`, `older` L | `eng.spc.smallshift.price` |
| `probplot` | Two probability plots, one above the other | `panels` (2 of { `values` at least 12, `label` L }); `x`, `y` L | `eng.spc.nonnormal.why` |
| `ocap` | Signal, three checks each with a way out, escalate, note | `checks` (3 L, two lines at most); `signal`, `found`, `none`, `note` L | `eng.spc.patterns.ocap` |

## Data of the shapes in `modelcost.js`

`L` is a pair `{ nl, en }`. Sums, rates, totals and the crossing points are worked out by the shape; every shape refuses wrong data.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `costpile` | Cost price of one part for two batches, a bar and a table | `material`, `machine`, `setup` (per batch), `scrap`, `overhead` (percent), `batches` (large, small); `batch` L, `names` (5 L) | `eng.cost.costprice.practice` |
| `drivers` | Overhead into two pools, a price per time, what two products pay per part | `pools` (2 of { `name` L, `cost`, `count`, `per` L }), `products` (2 of { `name` L, `batch` }); `overhead`, `each`, `batch`, `part` L | `eng.cost.abc.practice` |
| `doubling` | Time per unit at each doubling of the number made | `first` (minutes at unit `start`), `start`, `rate` (percent), `steps` 3; whole minutes; `y`, `x`, `min` L | `eng.cost.shouldcost.learning` |
| `breakeven` | Fixed cost, total cost and revenue, loss and profit coloured | `fixed`, `price`, `variable`, `max` (units); `revenue`, `total`, `fixedName`, `point`, `money`, `units`, `loss`, `profit` L | `eng.cost.contribution.breakeven` |
| `twoways` | Two bars: cost plus mark-up, and market price minus margin, with the gap between them | `market`, `margin` (percent of price), `estimate` (above the allowable cost), whole euros, the gap at least a tenth of the highest price; `plus`, `target`, `cost`, `markup`, `marginName`, `price`, `allow`, `gap`, `marketName` L | `eng.cost.pricing.gap` |
| `whale` | Profit of customers added up, best first | `profits` (6 to 10, thousands, falling); `y`, `total`, `x` L | `eng.cost.profitability.cts` |
| `deathspiral` | One machine cost over fewer and fewer parts | `fixed`, `parts` (3, falling); `machine`, `year`, `units`, `each`, `leave` L | `eng.cost.makebuy.practice` |
| `cashline` | Cash after each year, through zero at the payback time | `invest`, `saving`, `years` (3 to 6); `back`, `yearsName`, `y`, `x` L | `eng.cost.capex.payback` |
| `discount` | Three yearly amounts and what each is worth today, minus the purchase | `rate` (percent), `amount`, `years` 3, `invest`; amounts rounded to hundreds, the rounded sum must fit; `got`, `worth`, `year`, `sumName`, `paid`, `npv` L | `eng.cost.capex.npv` |
| `qualitycost` | Two piles of two kinds of cost on one scale | `piles` (2 of { `head` L, `parts` (2 of { `name` L, `cost` }) }) | `eng.cost.waste.practice` |
| `boxscore` | One page, three blocks of measures in two weeks | `week` L, `weeks` (2), `blocks` (3 of { `head` L, `rows` [{ `name` L, `values` (2), `money` or `plain` }] }); the second block makes 100% | `eng.cost.vsc.box` |
| `costbridge` | From last year's cost to this year's: volume, price, your effect | `old`, `now` ({ `parts`, `use`, `price` }), `unit` text; `names` (5 L), `parts` L | `eng.cost.savings.proof` |

## Data of the shapes in `modeldevops.js`

`L` is a pair `{ nl, en }`. Every shape refuses wrong data with a message that names the field.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `devloop` | A standing figure of eight, one way round | `sides` (2 L); `steps` (6 L, the first three on top) | `pm.devops.pipeline.wall` |
| `branches` | One branch away for weeks, below it one week from close by with five short branches | `weeks` (2 to 6); `unit`, `week`, `trunk`, `long`, `clash`, `brief`, `day` L | `pm.devops.trunk.trunk` |
| `stops` | Three habits on one road, each reaching further by itself | `stages` (3 L); `ways` (3 L); `person`, `auto` L | `pm.devops.cdflow.window` |
| `regroup` | Five metrics in a column, the old groups on the left, the new ones on the right | `metrics` (5 L); `changed` (places from 0, these get the colour); `was`, `now` ({ `year` number, `groups` 2 of { `name` L, `size` } }; the sizes of `now` make 5, of `was` less) | `pm.devops.fourkeys.together` |
| `switchlamp` | One lamp twice, switch off and on | `prod` L; `states` (2 of { `name`, `flag` L }) | `pm.devops.flags.kinds` |
| `servers` | Three ways to go live on the same servers | `servers` (6 to 8), `canary`, `rolled` (numbers); `names` (3 L); `old`, `fresh`, `of`, `all`, `few`, `turn` L | `pm.devops.strategies.pick` |
| `fires` | A house three times: fire, magnifying glass, hammer | `three` (3 of { `name`, `goal` L }) | `pm.devops.incident.change` |
| `andon` | Cord, light, team leader, one question with two ends | `cord`, `lamp`, `leader`, `ask`, `yes`, `goes`, `no`, `stops` L | `pm.devops.leanops.andon` |

## Data of the shapes in `modelot.js`

`L` is a pair `{ nl, en }`. Level numbers, which readings are stored and the number of links are worked out by the shape; every shape refuses wrong data.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `pyramid` | Five levels, the widest at the bottom, a timescale beside them | `levels` (5 L, level 4 first), `times` (3 L: level 4, level 3, levels 1 and 2), `scale` L | `eng.ot.levels.case` |
| `netlayers` | Office layers, the DMZ, plant layers, the direct way crossed out | `office` (2 of { `level`, `name` L }), `dmz` { `level`, `name` }, `plant` (4 numbers), `plantName`, `no` L | `eng.ot.purdue.meaning` |
| `nested` | Five boxes inside one another, each with an example | `levels` (5 of { `name`, `example` L }, largest first) | `eng.ot.hierarchy.names` |
| `tasksite` | Cloud, edge and controller, the internet line broken | `places` (3 of { `name`, `where`, `job` L }, far to near), `cut` L | `eng.ot.beyond.case` |
| `twoway` | Three systems, two messages down and two up | `systems` (3 L), `down`, `up` (2 L each, top pair first), `downName`, `upName` L | `eng.ot.orderflow.backflush` |
| `deadband` | Readings as dots, the band around the last stored one | `readings` (8 to 16 numbers), `band`, `unit` text; `value`, `time`, `stored`, `skipped`, `name` L | `eng.ot.historian.spike` |
| `nodetree` | A tree of objects and values, below it a bare register line | `root` L, `objects` (2 of { `name` L, `values` of { `name` L, `value` text }, 3 together }), `bare`, `register` L, `number` | `eng.ot.opcua.companion` |
| `pubsub` | Sender, broker, three readers, two of them subscribed | `sends`, `reads`, `sender`, `broker`, `none`, `address`, `topic` L; `readers` (3 of { `name` L, `asked` }) | `eng.ot.mqtt.case` |
| `spaghetti` | Every pair linked above, all linked to a hub below | `systems` (4 to 8), `pair`, `star`, `hub`, `links` L | `eng.ot.uns.case` |
| `itot` | OT inside IT, inside engineering, or one team from both | `names` (3 L), `it`, `ot`, `engineering`, `standards`, `plants`, `team` L | `eng.ot.governance.models` |

## Data of the shapes in `modeldrawings.js`

| Shape | Picture | Data | Used in |
|---|---|---|---|
| `projection` | Two panels: front and top view placed by the rule, with its cone symbol | `front`, `top` L; `ways` (exactly { `angle` 1, `name` L } and { `angle` 3, `name` L }, in that order) | `eng.drawings.views.projection` |
| `frame` | Feature control frame of a profile, three rows below that name each piece | `value` (a number above 0), `datums` (1 to 3 different letters); `names`, `notes` (3 L each: symbol, value, datums) | `eng.drawings.gdt.frame` |
| `errorline` | One error line: P the gap now, I the area so far, D the slope carried on | `points` (at least 6 of [time, error], the error falling; the last is now, before 70); `error`, `time`, `now`, `p`, `i`, `d`, `setpoint` L | `eng.drawings.pid_control.windup` |
| `fits` | Hole and shaft zones against the zero line, two fits | `hole` { `code`, `low` 0, `high` }; `shafts` (2 of { `code`, `low`, `high`, `name` L }: the first under the hole, the second above it), all in micrometres; `holeName`, `shaftName`, `unit` L | `eng.drawings.dims.fits` |
| `causes` | Matrix, causes down and effects across, crosses | `cause`, `effect` L; `rows`, `cols` (3 each of { `tag` text, `what` L }); `marks` [[row, column]], every row and column at least one | `eng.drawings.sis.ce` |
| `bumpstep` | Output step above, the PV below: dead time, time constant at 63%, gain | `step`, `gain`, `dead`, `tau`, `start`, `duration` (seconds; after the dead time at least 4 tau left); `output`, `pv`, `deadName`, `tauName`, `gainName` L | `eng.drawings.tuning.bump` |
| `damage` | A glass filled with the share of each kind of load, full at D = 1 | `levels` (3 of { `name` L, `n`, `breaks` }), shares together under 1; `full`, `total` L | `eng.mechanics.snlife.miner` |
| `namecut` | A steel name in pieces, one row each | `name` text; `pieces` (4 of { `text`, `name` L, `note` L }) that together make the name | `eng.mechanics.designation.usage` |

## Data of the shapes in `modelgrid.js`

All labels are `{nl, en}`; numbers are plain numbers and the drawing writes them in the card's language.

| Shape | Data | Refuses |
|---|---|---|
| `water` | `voltage`, `voltageNote`, `current`, `currentNote`, `power`, `powerNote`, `rule`, `back` | |
| `peaks` | `times` (ten hours), `peak` (kW of one), `spread` (hours), `from`, `to`, `all`, `together`, `note` | not ten times; peaks that do not miss each other |
| `link` | `contract` (kW), `connection` (kVA), `grid`, `lane`, `site`, `road` | contract not smaller than the connection |
| `feeder` | `start`, `rise`, `drop`, `low`, `high` (volt), `summer`, `winter`, `band`, `from`, `end` | leaving the band; rise or drop not above zero |
| `duration` | `values` (12 or more, any order: sorted here), `limit`, `unit`, `y`, `x`, `line`, `time`, `height` | a limit the curve does not cross |
| `hertz` | `states` (three of `{use, make, hz, note}`: low, 50, high) | a frequency that does not follow from use and make |
| `powertri` | `kw`, `pf` (0.5 to 0.95), `work`, `magnet`, `cable`, `factor`; kvar and kVA are worked out | |
| `baseline` | `months` (4 or more `[output, energy]`), `after`, `xMax`, `yMax`, `line`, `fixed`, `gain`, `before`, `later`, `x`, `y`; the line is least squares | a falling line; the month after not below it |
| `dayload` | `hours` (24, in kW), `shift` (from and to, in hours), `making`, `base`, `peak`, `y`; base and peak are worked out | a peak outside the shift; an hour in it at the base load |
| `torque` | `sync`, `rated` (turns), `top`, `start` (times nominal), `startName`, `topName`, `point`, `load`, `x`, `y`; the curve follows from these | rated not just below sync; top not above start |
| `waves` | `small` (two `{times, amp}`), `names` (first, the two, the sum) | other than two smaller, faster waves |

## Data of the shapes in `modelstation.js`

All text is L(nl, en). Each drawing follows from its data and refuses data that breaks the physics (`tests/modelstation.test.js`).

| Shape | Data |
|---|---|
| `coincidence` | `end`, `single`, `marks` (group sizes), `most`, `y`, `x`, `home`, `homes`, `per`, `floor` |
| `stackline` | `columns` (3 to 5), `layers` [{`name`, `values`}] (2 to 4), `limit`, `limitName`, `unit` (may be left out), `y` |
| `cablechecks` | `thermal`, `voltage`, `short`, `reserve` (names in the numbered legend), `station`, `far` |
| `roads` | `now`, `first`, `goal`, `roads` [{`when`, `then`}] (3) |
| `tripchain` | `battery`, `contact`, `coil`, `breaker`, `watch`, `small`, `trips` |
| `duval` | `point` [CH4, C2H4, C2H2 in %, sum 100], `ch4`, `c2h4`, `c2h2`, `names` [[code, L]] for PD, D1, D2, DT, T1, T2, T3 |
| `losscurve` | `iron`, `copper` (W), `to` (% load), `y`, `x`, `ironName`, `copperName`, `best` |
| `ageing` | `temps` (4 to 6, steps of 6, with 98), `y`, `x`, `ref` |
| `offsetwave` | `tau` (ms), `y`, `peak`, `steady`, `shifted`, `shift`, `zero` |

## Data of the shapes in `modelgoals.js`

All text is L(nl, en). Heights follow from the data; names are unique over all shape files.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `letterrows` | a letter, the word and its meaning per row | `rows` (4 to 6, `letter`, `word` starting with that letter, `means`) | SMART |
| `goalchart` | a goal above a falling KPI line with target line and deadline flag | `goal`, `kpi`, `target`, `deadline`, `values`, `aim` | goal, KPI, target, deadline |
| `supports` | a result carried by a goal on three pillars | `result`, `goal`, `pillars` (3), `note` | what a hard goal rests on |
| `weeks` | a run of weekly points with mean, aim or limit lines, a band and a key | `y`, `x`, `min`, `max`, `mark` (best, below, none), `low`, `values` (8 or more), `lines` and `band` (inside `min` and `max`), `keys` | baseline, range, goal at the average |
| `aims` | two groups of people aiming: each at an own flag, or all at one | `panels` (2, `name`) | own result or own contribution |
| `whyhow` | levels with "how?" downwards and "why?" upwards | `how`, `why`, `levels` (3 or 4) | cascade, line of sight |
| `rollup` | a goal bar, what the teams promise and what is left over | `unit`, `goal` {`name`, `n`}, `teams`, `parts` (2 or 3, together less than the goal), `gap` | adding it up |
| `stepline` | a level kept against a jump to a new level | `hold`, `holdNote`, `leap`, `leapNote` | daily management or breakthrough |
| `handdown` | at each level the means above becomes the goal below | `levels` (2 or 3, `who`, `goal`, `means`) | means to goal |
| `catchball` | a ball thrown down and back between two levels | `top`, `bottom`, `down`, `up`, `again` (in the middle: back and forth) | catchball |
| `xmatrix` | the X with four sides, owners and dots | `sides` (bottom, left, top, right), `owners`, `key` | X-matrix |
| `ogsm` | the O, G, S, M page, with optional numbered marks | `objective`, `goals`, `strategies`, `dash`, `action`, `marks` (4) | OGSM |
| `pages3` | three small pages, each with its question | `pages` (3, `kind` grid, map or a3, `name`, `ask`) | OGSM, strategy map, A3 |
| `okr` | objective, three key results from and to, actions underneath | `objective`, `results` (3), `actions` | OKR |
| `scorebar` | baseline to aim with where you stopped, and the 0 to 1 score | `unit`, `from`, `to`, `reached`, `start`, `end`, `now`, `score` | scoring |
| `expect` | two kinds of goal and the score to expect | `rows` (2, `name`, `note`, `at`, `low`, `high`) | committed or aspirational |
| `fourdx` | four disciplines inside the whirlwind | `wind`, `four` (4) | 4DX |
| `wigboard` | goal, lag line and two rows of weekly lead marks | `goal`, `lag`, `aimName`, `leads` (2) | players' scoreboard |
| `twolines` | the lead figure rises, the lag figure stays flat | `leadName`, `lagName`, `lead`, `lag`, `note` | counting trap |
| `yesno` | one question, two answers, what follows | `question`, `ways` (2, `say`, `name`, `example`) | performance or learning goal |

## Data of the shapes in `modelkpi.js`

`L` is a pair `{ nl, en }`. Every shape refuses a wrong number of parts.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `bsc` | The strategy in the middle, four views around it, each with a question | `core` L; `views` (4 of { `name`, `ask` L }: top, left, right, bottom) | `perf.kpis.steer.views` |
| `threetests` | Three questions down, each leaves to the right on "no"; the end below | `ask` (3 L), `out` (4 L), `yes`, `no` L | `perf.kpis.choose.tests` |
| `guardpair` | Two numbers on a seesaw, three fixed pairs below | `push`, `guard` L; `pairs` (3 of [push, guard]) | `perf.kpis.basket.guard` |
| `sharedcore` | Three teams side by side, one bar through all three, own numbers and guards below | `teams` (3 L); `core`, `compare`, `own`, `guards`, `steer` L | `perf.kpis.basket.standard` |
| `dualcheck` | One control, a leading number from above and a lagging one from below | `control` L; `lead`, `lag` { `name`, `ask` L } | `perf.kpis.activity.slow` |
| `drivertree` | Result on top, three branches down the left, two leaves beside each | `top` L; `branches` (3 of { `name` L, `leaves` (2 L) }) | `perf.kpis.drivers.read` |
| `twotrees` | A tree that adds up above, a tree without a formula below | `sum`, `logic` { `head`, `top` L, `parts` (3 L) } | `perf.kpis.tree.kinds` |
| `stratmap` | Four floors read from the bottom, arrows up | `floors` (4 L, bottom first); `note` L | `perf.kpis.strategymap.arrow` |
| `orphans` | Objectives and measures side by side, one of each left alone | `goal`, `measure`, `gap`, `orphan` L | `perf.kpis.strategymap.gaps` |
| `threedates` | A line of time with three dates, the arrival and a verdict per date | `dates` (3 L; the first two are late, the third on time); `arrives`, `late`, `ontime` L | `perf.kpis.meaning.late` |
| `seriesbreak` | A line that jumps at the change, the old rule dashed on | `old`, `fresh`, `both`, `note` L | `perf.kpis.kpicard.break` |
| `sidebyside` | Two charts of old and new: a steady gap and a swinging one | `old`, `fresh` L; `panels` (2 of { `head`, `then` L }) | `perf.kpis.change.parallel` |
| `entrysheet` | A card with two rows and three added ones, the old version behind | `head` L; `card` (2 L); `added` (3 L) | `perf.kpis.dictionary.book` |

## Data of the shapes in `modelvariation.js`

`L` is a pair `{ nl, en }`. Averages, medians, limits, moving ranges and sums are worked out by the shape. A line that has to look calm is refused when it holds a signal by the rules of the module (a point outside the limits, a jump above the range limit, eight in a row on one side of the average), and a line that has to show a signal is refused without one.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `hiss` | Two strips on one scale: noise only, and noise with a lasting change | `panels` (2 of { `label` L, `values` at least 12 }), `from` (where the change begins, eight or more left) | `perf.variation.normal.words` |
| `middles` | The same weeks with average and limits, and with the median only | `values` (at least 12, mean and median apart, no signal); `limitName`, `runName`, `average`, `median`, `limits` L | `perf.variation.readchart.rules` |
| `xmr` | Values with natural process limits, below them the moving ranges with their upper limit | `values` (at least 10, all inside the limits, one jump above the range limit); `x`, `natural`, `jumps`, `upper` L | `perf.variation.signals.limits` |
| `redroute` | Two or three questions down, the action beside each yes, the end after every no | `start`, `asks` (2 or 3 L, without "?"), `does` (as many L), `end` L; yes and no are written by the shape | `perf.variation.signals.redweek`, `perf.variation.react.three` |
| `newlimits` | A step up, old limits before it and new ones after | `before` and `after` (at least 12 each, `after` above the old upper limit); `change`, `old`, `fresh` L | `perf.variation.signals.redraw` |
| `unlike` | Three questions, each with a pair that is not equal | `rows` (3 of { `name` L, `pair` 2 L }) | `perf.variation.fair.same` |
| `baselines` | Months, the worst one, the one after; the gain from the worst and from the usual level | `months` (at least 8, the last but one the worst, by chance); `usual`, `worst`, `after`, `fromWorst`, `fromUsual` L | `perf.variation.regress.action` |
| `bothback` | Two teams with the same bad month, one gets an action, both come back | `acted`, `left` (at least 9 months each), `worst` (place from 0); `actedName`, `leftName`, `action`, `usual`, `wait` L | `perf.variation.regress.checks` |
| `addup` | Three months of late against all, added then divided, and the average of percentages | `what` L, `months` (3 L), `counts` (3 of [late, all]); `no`, `add`, `wrong` L | `perf.variation.smallcounts.count` |
| `rankgroups` | A ranking of six beside three groups | `sites` (6 short names); `ranking`, `grouped` L; `groups` (3 L: better, ordinary, worse) | `perf.variation.smallcounts.group` |
| `costscales` | A pair of scales: costs of waiting against costs of a wrong choice | `weigh`, `waitName`, `wrongName` L; `wait`, `wrong` (2 or 3 L each); `note` L | `perf.variation.nextdata.wait` |
| `ifthen` | What is counted and by whom, beside every outcome what will be done | `ask`, `who` L; `rows` (3 or 4 of { `when`, `then` L }) | `perf.variation.nextdata.rule` |
| `lineplan` | A chart whose last week crosses the action line, an arrow to four agreements | `values` (at least 10), `line` (between the lower limit and the average, only the last week under it); `name`, `average` L, `rows` (4 L) | `perf.variation.threshold.who` |
| `jumpback` | A timeline; from now an arrow over the outcome to then, one to the outcome, one ahead | `points` (4 L: then, outcome, now, next), `asks` (3 L) | `perf.variation.pressure.lookback` |

## Data of the shapes in `modeldash.js`

`L` is a pair `{ nl, en }`. Every label must stand, word for word, in the lesson or on the back. Every bar starts at zero (but for the length row of `dashcues`); green and red only say good and bad.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `dashrows` | Rows with a small picture, a name and a line; arrows between them or a bar under them where asked | `rows` (3 or 4 of { `sketch`, `head`, `line` L }); `sketch` is `line`, `bars`, `table`, `lookup`, `number` (with `big` and `beside`), `ask`, `round`, `board`, `action`, `wall`, `screen` (with `big`) or `phone`; with three rows also `flow: true` or `base` { `head`, `line` L } | `perf.dashboards.question.number`, `layers.down`, `board.leaders` |
| `dashfive` | A finished bar chart with the numbers 1 to 5 where the five choices show, their names below | `question`, `title` L; `bars` (4 of [name text, value], large to small); `names` (5 L) | `perf.dashboards.clean.labels` |
| `dashcues` | The same two values as position, length, angle and area, easy at the top; the bars of the length row do not share a start | `values` (2, rising), `names` (4 L), `easy`, `hard` L | `perf.dashboards.clean.eye` |
| `dashspark` | Table with a sparkline behind each number, one scale for all rows | `who`, `value`, `trend`, `note` L; `rows` (3 of { `name` text, `shown` text, `points`: the last one is the number shown }) | `perf.dashboards.dense.spark` |
| `dashperiod` | One line, and the cuts from its highest and lowest point | `values`, `span` (the cut after the peak must fall, after the low rise); `all`, `peak`, `low`, `falls`, `rises` L | `perf.dashboards.mislead.period` |
| `dashvary` | Run inside a band, plan dashed, the last month above plan but inside | `values`, `plan`, `from`, `to`; `gap`, `planName`, `spread`, `time` L | `perf.dashboards.variance.show` |
| `dashgrey` | Two variances in colour, grey, and grey with sign and word | `amount`, `rows` (3 L), `kinds` (2 of { `name`, `verdict` L }: bad first) | `perf.dashboards.variance.notonly` |
| `dashhouse` | Report page: house style in the head, calm bars, colour at the variance | `head`, `title`, `good`, `bad`, `calm`, `colour` L; `rows` (3 of [name, plan, actual], above plan is good) | `perf.dashboards.standard.brand` |
| `dashphone` | A phone with what stays, four dashed boxes with what may go | `keep`, `drop`, `period`, `plan`, `actual`, `verdict` L; `gone` (4 L) | `perf.dashboards.standard.phone` |
| `dashask` | Two or three statements down, what fits leaves on yes; a last end and a separate check may follow | `ask` (2 or 3 L), `end` (as many L, or one more), `yes`, `no` L; `level` L may be left out | `perf.dashboards.board.red`, `alive.repair` |
| `dashpage` | One page: message, chart with target, two boxes, and what it cannot carry below | `values` (6), `target`; `title`, `chart`, `change`, `ask`, `limit` L | `perf.dashboards.story.cannot` |

## Data of the shapes in `modelrhythm.js`

The pictures of the meeting rhythm (perf.rhythm). All text is L(nl, en).

| Shape | Picture | Data | Card |
|---|---|---|---|
| `rhythmmove` | four rhythms; each case leaves the wrong one for the right one | `rhythms` (4), `cases` (2 of `{what, at, to, so}`, `at` and `to` 0 to 3 and different) | meetings.wrong |
| `rhythmcascade` | three levels; problem up, decision back | `levels` (3 of `{name, when}`, top first), `up`, `back` | cadence.often |
| `rhythmfade` | the manager chairs all along while your part shrinks | `times` (3), `manager`, `you`, `mine` (3) | cadence.chair |
| `rhythmdone` | counts per week; done halfway, worked later | `y`, `before` and `after` (4 numbers of 1 to 8 each, lower after the first week), `done` and `worked` (`{name, note}`), `wait` | followup.done |
| `rhythmlist` | an action list: one line stays, one gets a new step, one is struck out, one leaves | `title`, `items` (4 of `{name, note}`, in that order), `away` | followup.choose |
| `rhythmhours` | open hours cut into weeks, and a new action after them | `per`, `open` (`open/per` a whole 2 to 4), `unit`, `week`, `openName`, `newName` | followup.hours |
| `rhythmwindow` | the room between numbers and latest day, reached in two ways | `ready`, `last`, `early`, `here`, `late`, `ways` (2: moved, existing) | calendar.proposal |
| `rhythmopen` | a speech balloon of three pieces; the voice falls at the second | `pieces` (3 of `{name, say}`), `voice` | leadstart.first |
| `rhythmsilence` | a question, five counts, one person, on | `ask`, `count`, `one`, `on` | leadstart.silent |
| `rhythmpark` | a subject leaves the circle; an urgent one goes at once | `start`, `topic`, `moment`, `urgent`, `now` | leadstart.long |
| `rhythmaction` | who, what, when filled in, and a vague line with a gap | `slots` (3), `good` (3), `vague` (2), `no` | leadstart.close |
| `rhythmends` | two teams with as many problems; none or all go up | `up`, `team`, `ends` (2 of `{head, maybe}`, first none, then all) | triage.all |
| `rhythmspan` | bars across two teams are the same, loose boxes their own | `teams` (2), `same` (3), `own` (2 pairs) | moreteams.same |
| `rhythmtrend` | a better last week in a falling trend | `values` (12 or more, 0 to 100, falling, the last above the one before), `y`, `week`, `x`, `trend` | decidemonth.speeds |
| `rhythmrun` | each month against plan, and the running total | `goal`, `target`, `actual` (3 to 6; last month above, total below plan), `month`, `year`, `green`, `red` | decidemonth.example |
| `rhythmbowl` | a bowling chart, two rows of six months | `goal`, `target`, `actual` (1 to 6 numbers), `plan`, `real`, `ytd`, `of`, `red`, `green` | monthly.chart |
| `rhythmsieve` | rows you discuss and rows you skip | `rows` (`'red'`, `'green'` or `'odd'`), `red`, `green`, `odd`, `talk`, `skip` | monthly.exceptions |
| `rhythmsignals` | three charts: too few points, within the limits, one outside | `limits` ([low, high]), `charts` (3 of `{values, name, note}`), `limit` | monthly.signal |
| `rhythmways` | goal line and pace line, with what each of four ways moves | `goal`, `pace`, `now`, `ways` (4: 1 and 2 lift the pace, 3 names the end point, 4 lowers the goal) | adjust.ways |
| `rhythmrevise` | the goal line steps; the old one runs on dashed | `oldName`, `was`, `newName`, `now` (1 to 60, now lower, 8 or more apart), `why`, `x` | adjust.change |
| `rhythmshift` | two people move; what is undone here, what it brings there | `from`, `to`, `lies`, `until`, `gain` | adjust.shift |
| `rhythmback` | the question looks back to what was known then | `line` (3), `ask`, `ends` (4 possible answers) | quarter.again |

## Data of the shapes in `modelbehaviour.js`

All text is L(nl, en). All drawings are our own; where a study or a maker is named, the card says so in `by`. Averages are worked out by the shape; every shape refuses wrong data.

| Shape | Picture | Data | Card |
|---|---|---|---|
| `behaveday` | The same day twice, the counted part grows | `before`, `after` (shares, rising); `first`, `then`, `counted`, `rest`, `note` | `perf.behaviour.attention.less` |
| `behavesplit` | Two panels: number and work together, then apart (fixed lines, a sketch) | `panels` (2), `number`, `work` | `perf.behaviour.gaming.goodhart` |
| `behaveways` | Four ways with a sketch each, under one heading | `top`, `ways` (exactly 4 in this order: shift, pick, change what counts, make up) | `perf.behaviour.gaming.forms` |
| `behavepress` | A light and a heavy weight on the number and on the work under it | `light`, `heavy`, `number`, `work` | `perf.behaviour.campbell.safety` |
| `behavetwouses` | One number, two uses: a lens on a gear, an arrow under people | `number`; `left`, `right` { `name`, `aim` } | `perf.behaviour.campbell.use` |
| `behavecheck` | The same eight jobs three times: all, some marked, a lens on a few | `side` (which of the jobs 0 to 7 have the side effect); `number`, `counts`, `second`, `shows`, `spot`, `sees` | `perf.behaviour.redesign.beside` |
| `behavetrial` | Timeline with a stop rule and three choices at the end | `start`, `end`, `stop`, `early`, `choices` (3) | `perf.behaviour.redesign.page` |
| `behaveweeks` | Two groups counted week by week, one with a measure for a while | `from`, `to` (weeks); `y`, `x`, `before`, `during`, `after`; `fined`, `free` { `name`, `of` (size of the group), `sums` (count of the whole group a week) }, averages 0 to 25 | `perf.behaviour.fine.daycare` |
| `behavethreshold` | Money against score with one jump, two points | `money`, `score`, `limit`, `near`, `above` | `perf.behaviour.bonusread.threshold` |
| `behavelinks` | Two things that both predict two others, the stronger arrow thick | `from` (2: coin, smile), `to` (2: many, good); the first is stronger for the first; `strong` | `perf.behaviour.recognise.work` |
| `behavefour` | Four choices as pictures | `choices` (4 in this order: money, a compliment, fixing, nothing) | `perf.behaviour.recognise.choose` |
| `behavehandover` | Your page crosses a line to those who decide | `you`, `lines` (3), `they`, `decide` | `perf.behaviour.payround.yours` |
| `behavethoughts` | Four people, each with a thought | `reasons` (4 in this order: the reaction, no effect, a colleague, fix it) | `perf.behaviour.hidden.reasons` |
| `behaveroom` | What can still be done shrinks over time, two moments (a sketch) | `room`, `early`, `late`, `time` | `perf.behaviour.hidden.fix` |
| `behaveasked` | Three questions, a bar with the share under each | `head`, `rows` (3 of { `ask`, `share` 0 to 100 }) | `perf.behaviour.askred.worry` |
| `behavetop` | Boss, team leader and team twice: what goes down | `who` (3); `left`, `right` (2 each) | `perf.behaviour.blame.middle` |
