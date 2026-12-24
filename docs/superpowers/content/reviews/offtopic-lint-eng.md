# Unrelated wrong options: eng.machining, lines, safety, moulding, mechanics (branch lint-eng)

150 findings (nl and en counted separately). A finding counts as rewritten when the flagged option is gone, as lintOk when it stayed with a reason on the question. Rewrites are made in both languages, also where only one was flagged.

| Module | Findings | Rewritten | lintOk |
|---|---|---|---|
| eng.machining | 38 | 12 | 26 |
| eng.lines | 30 | 9 | 21 |
| eng.safety | 29 | 0 | 29 |
| eng.moulding | 28 | 5 | 23 |
| eng.mechanics | 25 | 2 | 23 |

Keys, option order, ids and explanations are unchanged. Quiz answers live only for the session; the one place that stores option text is the pre-guess in a lesson visit (to resume). A stored guess of a replaced wrong option still shows its old text and is still judged wrong.

Rewritten wrong options were not looked up in outside sources; they rest on the lesson texts.

## Doubts for a reviewer

1. eng.safety.guarding#r2 nl "Een veiligheidsfunctie valideren": kept; few would call a bridge in the cabinet that.
2. eng.safety.incidents#r0 en "An inspection that found nothing wrong": kept; weak.
3. eng.safety.change#r3 nl "ploegoverdracht op een magneetbord": kept; one could argue a board replaces a spoken handover, and with it a barrier.
4. eng.lines.oee_auto#r3 "als omstellen geteld": kept; weak as a data explanation.
5. eng.lines.risk#p0 new "cobot langzamer": wrong because payback counts the output; a reader could argue about it.
6. eng.machining.deephole#r3 new "kotteren met een lange staaf": wrong at 40 x D; the explanation does not name it.
7. eng.machining.capable#r1 new "de operator, na de wissel van de ploeg": a setter may say an operator moved the offset, but the key names what changed in the process.
8. eng.machining.tools#r1 new "Een stillere snede": short, and easy to strike out.
9. eng.lines.stoppages#r3 new "true picture of the causes": the near miss of "data is unreliable"; check the tone.
10. eng.moulding.newmould#r5 new "lower than the previous one": a manager does ask this; "who pays for the corrections" must stay clearly better.

## Review (24 December)

The 150 findings sit in 108 questions. All 108 were answered blind first: Dutch, options shuffled, no key, no lesson, no `lintOk` text. Score 108 of 108, so the wrong options did not hold anyone back. Per question, the wrong options that an intelligent colleague strikes out at once:

| Strikes | Questions | Of which kept with `lintOk` only |
|---|---|---|
| 0 | 33 | 31 |
| 1 | 48 | 35 |
| 2 | 22 | 16 |
| 3 | 5 | 5 |

The 27 questions with two or three strikes got new wrong options, and so did three that were weak or could be defended. After the change each has at most one easy option left, in the reviewer's own judgement (not blind).

| Module | Questions | New options in | Options replaced | Only the explanation | Left as it was | Still `lintOk` |
|---|---|---|---|---|---|---|
| eng.machining | 30 | 6 | 10 | 1 | 23 | 23 |
| eng.lines | 21 | 8 | 13 | 1 | 12 | 16 |
| eng.safety | 20 | 7 | 12 | 0 | 13 | 19 |
| eng.moulding | 20 | 7 | 12 | 0 | 13 | 15 |
| eng.mechanics | 17 | 2 | 4 | 0 | 15 | 15 |

"Left as it was" includes two questions (`lines.autobasics#r3` en, `mechanics.weldfatigue#r2` nl) where only the `lintOk` reason was corrected: it called an easy option believable. With every `lintOk` in these questions taken away, only the rule `offtopic` fires, so none of them hides another finding. A `lintOk` that no longer had a finding is gone.

Question texts changed in six: `lines.stoppages#r3` ("meestal"), `machining.processes#p0` (from a rough bar, so a grinder is not a second answer), `moulding.tooling#r2` (preventive maintenance), `moulding.newmould#r5` (which question shows what the mould will really cost), `safety.loto#r2` (energy is also locked and tagged, which the old text left out), and the hint of `lines.linechange#p0` (it struck out the new option).

### Options that could be defended or were not true

- `moulding.newmould#r5`: a manager may well ask for the steel or compare the quote; the question now asks for the real cost.
- `machining.capable#r1`: a shift change can move the average, so "de operator" could be right. Now "de stukken zijn onderling meer gaan verschillen", which contradicts the equal spread.
- `safety.loto#r2`: the old text skipped locking, so the next step in the lesson's order was the lock.
- `safety.change#r3`: see below.

### The ten doubts

1. `safety.guarding#r2`: validating is gone; "een storing tijdelijk repareren" is what a colleague would say. The explanation says why it is no repair.
2. `safety.incidents#r0`: the inspection is gone; an accident with damage but no injury is Bird's middle layer, which the lesson keeps apart from near misses. The OSHA wording agrees ("no property was damaged and no personal injury was sustained", as quoted on en.wikipedia.org/wiki/Near_miss_(safety), opened 24 Dec 2026). The breakdown stays.
3. `safety.change#r3`: a board can indeed replace a spoken handover, so it is gone. The new options drop a barrier that is on paper (the second signature on a permit, a round in the maintenance plan); the explanation says both kinds go through the change screen.
4. `lines.oee_auto#r3`: stays; a stop booked under another heading is a believable wrong guess.
5. `lines.risk#p0`: the cobot stays; its speed is already in the payback time, and the explanation now says so.
6. `machining.deephole#r3`: true. Sandvik gives at most 10 x the bar diameter for damped steel bars and 14 x for damped carbide reinforced bars (sandvik.coromant.com/en-us/tools/silent-tools/turning-silent-tools, opened 24 Dec 2026). The explanation now names it.
7. `machining.capable#r1`: replaced, see above.
8. `machining.tools#r1`: the quieter cut is gone; "een langere cyclustijd bij hetzelfde programma" is wrong because the feed is fixed in the program.
9. `lines.stoppages#r3`: the tone is fine; it is the mistake the lesson warns about.
10. `moulding.newmould#r5`: replaced, see above.

Other fact added from outside the lesson: `lines.linechange#p0`, Shingo's shares of setup time, about 50% for trial runs and adjustments and 5% for removing and mounting (nraoiekc.blogspot.com/2012/06/smed-system-shigeo-shingos-explanation.html, a summary of his book, opened 24 Dec 2026).

Seen, not changed: in `machining.toolbasics#c1` the English options 3 and 4 (price, speed) stand in the other order than the Dutch ones. That was so before this work, both are wrong options, and answers are judged by text.

## Fresh judgement of the final options (24 December)

43 questions with changed options or text, answered blind (options shuffled, no key): 43 of 43. The `lintOk` lines were visible to the judge and point at some traps.

Repaired:

- `moulding.defectdata#r1`: "cheap parts in very large numbers" could be defended (volume pays for monitoring). Now cheap parts that are easy to sort afterwards.
- `safety.incidents#r0`: the explanation said any damage makes it an accident. ISO 45001 draws the line at injury and ill health, so the sentence now says how this lesson counts damage.
- `lines.linechange#p0`: Shingo's shares are dropped. The book could not be opened, and the table on Wikipedia names no source. This replaces the "other fact added" above.
- nl = en or language: `machining.millstrategy#r2`, `machining.deephole#r3`, `machining.quality#r1`, `lines.autobasics#r3`, `safety.investigate#r3`.
- `machining.toolbasics#c1`: English options in the Dutch order (answers are compared as text).

Source checks, all opened 24 December 2026:

- `safety.arcflash#p0`: holds. Incident energy follows fault current, arcing time and distance (osha.gov/laws-regs/regulations/standardnumber/1926/1926SubpartVAppE; library.e.abb.com arc flash mitigation paper). A mat or a shorter job is none of these.
- `machining.fiveaxis#r2`: holds. Angled holes on several faces are positional 3+2 work, impeller blades need simultaneous (okuma.com/blog/3-plus-2-versus-5-axis).
- `machining.deephole#r3`: holds. Boring bars: about 4 x D steel, 6 x D carbide, 10 to 14 x D damped (sandvik.coromant.com turning application guide), far below 40 x D. The explanation names no number.
- `lines.linechange#p0`: not confirmed, see above.

Seen, not changed: `machining.capable#r1` "the measuring system" (a drifting gauge would also move the measured average; the key adds the cause the lesson teaches). `lines.linechange#p0`: in the lesson's worked example swapping (20 min) takes longer than adjusting (15 min), while the key says adjusting often takes longest.
