# Review: late performance drafts (dashboards, rhythm, behaviour, conversation)

Range: 30963d7af..13c6f92a0 on branch perf-late. Read: every entry of the change log (nl and en), all Dutch lessons of the four modules, and the rulings on chairing and the action line.

## Verdict per module

- perf.dashboards: approve after one fix (finding 2).
- perf.rhythm: approve after the chairing and action line pairs (findings 1 and 3).
- perf.behaviour: approve as it is.
- perf.conversation: approve as it is.

## Findings by severity

### Medium

1. Chairing. rhythm cadence (chair) says the line manager chairs from the start, with no room for the consultant to open the first meetings, while rhythm daystart (leadstart) has the learner leading the daily start for "these weeks". One sentence in each makes them fit the ruling. goals execution (wiglast, "from week two") already fits and stays. The rhythm questions and terms still hold under the new wording (chairing "from the start" or "from the first week" remains the preferred answer). No bank item rests on who chairs.
2. dashboards charts (dense, reveal): the list of three has no bullet on its first line, so the three do not stand below each other as one list (nl and en).
3. The glossary defines the action line three ways (goals: the team stops and looks for a cause; variation: a named person does something; rhythm: someone does something). One definition below is true in all three. In English, goals also calls it "Trigger" where the other modules say "Action line". The goals bank quotes the teach sentence ("the level at which we stop and look for a cause"), so that sentence keeps those words.

### Low

4. Outside these drafts: section 6 of the wiring plan appends to pm.formats.governance "de lijnmanager vanaf de eerste keer voor" / "the line manager chairs ... from the first time". To match the ruling, use: "een prestatieoverleg van de lijn zit de lijnmanager zo vroeg mogelijk voor, liefst vanaf de eerste keer." and "the line manager chairs a performance review of the line as early as possible, preferably from the first time."

No other hidden list, no pointer to a module that opens later, no wrong lesson title and no contradiction between modules found. Two pointers go forward to a later lesson inside their own module (behaviour gaming to "Meten om te leren of om te oordelen", behaviour redesign to "Wat doe je met wat je hoort?"); no change proposed.

## Checks on the replacements

All 16 pairs matched exactly once on a scratch copy. After applying them, for dashboards, rhythm, goals and variation: validator passes, lint has no findings for the module, and the node tests fail on exactly the same names as on the unchanged branch wired the same way (13 or 14 failures that come from the scratch wiring).

## Replacements

`docs/superpowers/content/drafts/perf.dashboards/charts.nl.js`

- Old: `Deze week tegen doel: een bulletgrafiek`
- New: `• Deze week tegen doel: een bulletgrafiek`

`docs/superpowers/content/drafts/perf.dashboards/charts.en.js`

- Old: `This week against target: a bullet graph`
- New: `• This week against target: a bullet graph`

`docs/superpowers/content/drafts/perf.rhythm/cadence.nl.js`

- Old: `Een lijnmanager zit vanaf het begin voor; jij coacht vanaf de zijlijn en stapt dan terug.`
- New: `Een lijnmanager zit zo vroeg mogelijk voor, liefst vanaf het eerste overleg; jij opent hooguit de eerste keren. Je coacht vanaf de zijlijn en stapt dan terug.`

`docs/superpowers/content/drafts/perf.rhythm/cadence.en.js`

- Old: `A line manager chairs from the start; you coach from the side, then step back.`
- New: `A line manager chairs as early as possible, preferably from the first meeting; you open the first few at most. You coach from the side, then step back.`

`docs/superpowers/content/drafts/perf.rhythm/daystart.nl.js`

- Old: `leid jij deze weken de dagstart`
- New: `leid jij de eerste keren de dagstart`

`docs/superpowers/content/drafts/perf.rhythm/daystart.en.js`

- Old: `you lead the daily start these weeks`
- New: `you lead the first few daily starts`

`docs/superpowers/content/drafts/perf.rhythm/review.nl.js`

- Old: `'De afgesproken waarde waarbij iemand iets doet.'`
- New: `'De afgesproken waarde waarbij iemand iets doet, los van het doel.'`

`docs/superpowers/content/drafts/perf.rhythm/review.en.js`

- Old: `'The agreed value at which someone acts.'`
- New: `'The agreed value at which someone does something, separate from the target.'`

## Earlier modules

`docs/superpowers/content/drafts/perf.goals/goal.nl.js`

- Old: `'Het niveau waarop het team stopt en een oorzaak zoekt, los van het doel.'`
- New: `'De afgesproken waarde waarbij iemand iets doet, los van het doel.'`

`docs/superpowers/content/drafts/perf.goals/goal.en.js`

- Old: `'The level at which the team stops and looks for a cause, separate from the target.'`
- New: `'The agreed value at which someone does something, separate from the target.'`
- Old: `term: 'Trigger'`
- New: `term: 'Action line'`
- Old: `['Trigger', 'Says when`
- New: `['Action line', 'Says when`
- Old: `'Range and trigger'`
- New: `'Range and action line'`
- Old: `(where we want to be) from the trigger:`
- New: `(where we want to be) from the action line (trigger):`

`docs/superpowers/content/drafts/perf.variation/decide.nl.js`

- Old: `'De afgesproken waarde waarbij een benoemde persoon iets doet.'`
- New: `'De afgesproken waarde waarbij iemand iets doet, los van het doel.'`

`docs/superpowers/content/drafts/perf.variation/decide.en.js`

- Old: `'The agreed value at which a named person does something.'`
- New: `'The agreed value at which someone does something, separate from the target.'`
