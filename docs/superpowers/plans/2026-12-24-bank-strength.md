# How much is a pass on a practice test worth? (24 December)

**Answer: in most sampled modules, not much.** Of 120 live items, 101 were answered right on common sense or a tell alone, so without the lessons. A pass (80%) is within reach without the lessons in five of the six modules; only `eng.switchgear` mostly holds. Nothing in `src/` was changed.

## Method
Six open modules, 20 items each, 5 per level, Dutch, seeded sample: `pm.negotiate` (the people subject), `pm.intake`, `pm.run`, `eng.quality`, `eng.switchgear`, `speak.words`. A script wrote stem and shuffled options only; keys went to a separate file, opened after all 120 were answered. Each item got one reason: **C** common sense, **T** a tell (length, tone, the one concrete option, echo, absurd others), **K** real knowledge needed, **G** guess. No lesson or bank text was read before answering.

## Scores

| Module | Right | C | T | K | G | C+T right | C+T right, L1 / L2 / L3 / L4 (of 5) |
|---|---|---|---|---|---|---|---|
| pm.negotiate | 20/20 | 16 | 4 | 0 | 0 | 20 | 5 / 5 / 5 / 5 |
| speak.words | 20/20 | 18 | 1 | 0 | 1 | 19 | 5 / 5 / 5 / 4 |
| pm.run | 19/20 | 15 | 3 | 1 | 1 | 17 | 5 / 4 / 3 / 5 |
| pm.intake | 19/20 | 12 | 5 | 1 | 2 | 17 | 4 / 4 / 4 / 5 |
| eng.quality | 20/20 | 11 | 4 | 5 | 0 | 15 | 5 / 3 / 4 / 3 |
| eng.switchgear | 20/20 | 7 | 6 | 7 | 0 | 13 | 2 / 3 / 5 / 3 |
| **All** | **118/120** | **79** | **23** | **14** | **4** | **101** | 26 / 24 / 26 / 25 (of 30) |

Of the 102 C or T items, 101 were right. The "Right" column overstates a real learner: the reader knows these subjects and got the K items from knowledge. Use the C and T columns.

Expert items (L4) are no harder to guess than Basis items.

## Against the pass mark
Estimate for a sharp 28-year-old without the lessons. Assumed per item: C right 80 to 100%, T 60 to 100%, K and G about 25 to 30%. The chance is for the 20-item Expert test (16 needed), taken at the middle of the range; "3 tries" treats the tries as independent.

| Module | Expected score | Pass in 1 try | Pass in 3 tries | Without the lessons? |
|---|---|---|---|---|
| pm.negotiate | 76–100% | about 90% | almost sure | yes |
| speak.words | 76–97% | about 90% | almost sure | yes |
| pm.run | 72–93% | about 75% | 99% | yes |
| pm.intake | 67–90% | about 60% | 90% | likely |
| eng.quality | 62–83% | about 35% | 70% | within a few tries |
| eng.switchgear | 55–76% | about 15% | 35% | mostly not |

Three things make it easier still: tries are unlimited and the best one counts; the result screen shows every right answer while the bank holds only 40 items; and "Dit ken ik al" opens the tests without reading a lesson. Gold (90%) is also in reach for the first two or three modules.

## Causes, most common first
1. **The wrong options are things no sensible adult would do** (go behind someone's back, hide, bluff, answer rudely, do nothing). Most of the C items. `pm.negotiate` b19 (rude reply, grovel, say nothing, or summarise and ask); `speak.words` b8 (safety shower blocked: report later, or say it now).
2. **The right option is the careful, two-step one that explains itself**: measure first, ask first, "not necessarily". `pm.intake` b44 (the only answer with a range and a next step); `eng.quality` b14 (the longest, with the reason and the cost).
3. **Names and pairs that explain themselves.** `pm.intake` b5 (MORE PIES: the label is in the example); `eng.quality` b8 (flatness, roundness, squareness, position).
4. **The wrong options are technically silly** ("happens by itself", "nobody measured", "melted shut"). `eng.switchgear` b11 (needle under minimum: only one option is about leaking gas); `eng.quality` b24.
5. **The stem gives it away or echoes the answer.** `eng.switchgear` b7 (works smoothly, yet can fail: "no visible sign"); `pm.negotiate` b17 (packages "not worth the same").

What is **not** the cause: the classic lexical tells. Over all 50 banks (1397 choice items) the right option is the longest in only 7%, repeats stem words more than the others in 12%, uses absolute words as often as wrong ones (15% and 14% of options), and sits evenly in positions 1 to 4. `questionlint.js` already does that job. A new word-count lint would not catch this.

## Proposed approach (smallest first)
1. **A blind gate, not a lint.** `scripts/blind-items.mjs` (the sample script of this measurement: stem and shuffled options only) plus one rule for bank writers and reviewers: *each wrong option is something a sensible person who skipped this lesson would really pick*; use the blueprint's `traps`, and give all options the same tone and number of steps. A reviewer answers blind first; an item answered for reason C or T is sent back. New and reworked banks go through it. About half a day.
2. **Rework distractors, keep stem, key and id** (both languages). Order: `pm.negotiate` and `speak.words` first, then `pm.run`, `pm.intake`, `eng.quality`; `eng.switchgear` last. In each, L4 and L3 first: they carry the Expert test and gold. Aim: blind expectation at most 60%, where one try passes about 5% of the time.

| Module | Items to rework (of 40) |
|---|---|
| pm.negotiate | 14–19 |
| speak.words | 14–19 |
| pm.run | 11–17 |
| pm.intake | 8–16 |
| eng.quality | 3–12 |
| eng.switchgear | 0–7 |

About 50 to 90 items for these six. If the other 44 banks are alike, several hundred; measure each by the same blind pass before rewriting. Start with one pilot (`pm.negotiate`, one Opus or Sonnet writer and one reviewer), then check it on Merijn: 20 items from a module he has not studied.
3. **Smaller, optional:** show the right answers only for the topic and not per item after a miss, or grow banks to 60 items. Not needed for step 2.

**People who already have a medal keep it.** Medals and best scores are stored and never lowered (`flair.js`, `medalFor`). Reworked items keep their id; an item that is replaced outright goes into `retired` and gets a new id.

For behaviour subjects (Speaking, people skills) part of the common sense is real: good advice sounds sensible. There a lower ceiling may be unreachable; scenario items where two reasonable moves compete (`best`) are the way.

## Limits
- One reader, an AI that knows the subjects; C and T are its judgement of what someone else would do, probably on the generous side. No human was tested.
- 20 of 40 items per module, 5 per level: the level columns are indications only, and module differences of a few items mean nothing.
- Dutch only. `all`, `match` and `order` count as right only when fully right.
- The percentages in the pass table rest on the assumed hit rates above.
- `pm.lead` was not sampled: its first items were seen while looking up the file format.

## Pilot on pm.negotiate (24 Dec, 03:20 UTC)

Branch `bank-sharp` (28e50adf1 tool, 21f809588 bank): 2 items kept, 26 sharpened, 12 replaced. Two readers on a small model, each with one version, told to use common sense only:

| | Right | Basis | Werkkennis | Gevorderd | Expert | By common sense or a tell |
|---|---|---|---|---|---|---|
| Old | 35 of 40 | 12/12 | 11/12 | 5/8 | 7/8 | 27 |
| New | 31 of 40 | 11/12 | 10/12 | 5/8 | 5/8 | 20 |

One reader per version, so a difference of four can be chance. A language model knows negotiation theory even when told not to use it, so this method cannot tell how a person without the lessons scores. The measuring instrument has to be checked first.

**Ruling:** no rewriting of other live banks now. First a person: Merijn does twenty items of a module he has not studied. New modules do get the blind round, because it also finds second right answers. The pilot stays on its branch.
