# Review: wave W7 (perf.conversation live, pm.perform leaves the app)

Range: 9d7c03474..4b74b29bf plus the merge b57480090 (tip of perf-w7), on top of perf-w6 (47c140a13). Plan: `docs/superpowers/plans/2026-12-23-perf-wiring.md` 2 (R-5 to R-7), 3.1, 3.3, 6.1, 6.2 W7, 7.

**Verdict: approve.** No high or medium findings. No learner lost or changed progress in any case tried. The low findings are wording and one open question for Merijn; none blocks the push.

## Findings

### Low

1. **Two pointers in perf.rhythm send the reader to a lesson that says it is about something else.** `cadence` and `daystart` talk about someone who misses agreements with his team; daystart even says "his team leader takes that up". The lesson "Als een afspraak niet is nagekomen" opens with: it is about agreements made with you, those between the team lead and his people are his. Reproduce: read the last block of `cadence` (keep, renew, drop) and `daystart` (close out loud) next to part `first` of `perf.conversation.promise`. Pairs below: the pointer now says it is for an agreement with you.
2. **The film of the people field still names the removed module.** Subtitles `pm.field.people.nl.vtt` ("Het laatste station is Sturen op prestaties.", "Tot slot Sturen op prestaties, ...") and the en file say so, and so does the voice. From this wave that station is not on the map. The plan accepts this until asked again at wave 7 (Q3), so **ask Merijn Q3 now**. No wave waits for it.
3. **The pointer in perf.behaviour `red` (advice) is stiff and promises the wrong thing**: "Hoe een leidinggevende op rood kan reageren, hoort bij de les ...". The lesson is about helping a manager to react better. Pairs below.
4. **Some sentences in perf.conversation are translated or unclear**: "Ja, mits het er is", "vragen om trouw", "niet in een opeengestapelde ergernis", "een openbare rekening" / "a public account", "Zwijgen en lopen kost jou", "dan houdt men fouten stil", "komt de eigenaar weer zichtbaar te liggen"; one model answer says "u" to Ingrid where other lessons say "je". An opener says "fabrieksmanager" where the lesson says "plantmanager" (in the diff and in the draft). Pairs below.

### Notes (no change proposed)

- An old event with only pm.perform shows and refreshes just the first of its seven modules ("Indicatoren die sturen") on the week screen, as since wave 1. For someone who did only the last two lessons that is not the best one. Nothing stored changes.
- The other three field films show the old place on their map (plan R-7, risk 12).
- Revert the merge (`git revert -m 1`), so wave 7 must land as a merge commit.

## The seven points

1. **Block, slot by slot: right.** All 8 slots keep the same question, the same right answer and position, nl and en; a few wrong options and one "why" are reworded. `r4` and `r5` are new and get no box. Someone who passed the lesson before keeps passed, perfect and boxes, sees 5 of 5 parts, "Nieuwe vragen: 2 in Werkkennis." on the module and "Deze les is uitgebreid: 2 nieuwe vragen." in the lesson. That is true and right. The checklist rule "new questions in a new micro lesson" does not bite here: the old lesson had no micro lessons, so nobody has a part recorded.
2. **The end of pm.perform: clean.** What is left in `src` is the alias table, comments, a lint note, a picture id, the drawings in the field films and the `retiring` checks. The lookups on a stored id that I read guard for a missing module, or go through the alias. No crash or raw id on home, map, module, lesson, progress and week screens. Medals, tests, checks and seen introductions under the old id stay stored and are not shown. The old event reads as the seven Prestaties modules that took its lessons (not perf.data): right.
3. **Seven waves together: right.** 1600 of 1600 simulated runs over v780, v785 and W1 to W7, including any version in any order, back to older ones, long offline, old backups, and wave 7 withdrawn and shipped again. Half done on the old phone, two parts on the new one, finished on the old one: passed in both merge orders, parts and boxes kept, "1 new question" left, which is correct. Rollback: reverting the merge equals the W6 tree; with `withdrawn: true` the validator passes and 278 of 278 related tests pass; shipping again equals the tip.
4. **Test edits: acceptable.**
   - Deleted test (last waiting lesson says "next lesson") and the reduced one: they guarded lessons that no longer exist. After a rollback the old tests come back with the revert.
   - maplabels, pm.outside: a long unlit label of four lines is no longer checked, only one of two. Small loss; the browser check found no label outside its place.
   - perf-coming-ui: puts the last module back to "to come" in its own process. The screens stay tested.
   - Browser steps that take the parts off a lesson: no shipped lesson is in one piece any more, so this tests only code kept for that case. The steps on the retiring list are gone; no module is retiring.
   - **The two film tests do not skip because of this wave.** They already skipped in my W6 run: "no text-first films left (6 Dec)" (picture.test.js) and the same empty list in textfirst.test.js. Not guarded: a text-first film, of which there are none.
5. **Maps: good.** 18 combinations (320, 384, 1280 px; light nl and en, dark nl; Projects and Prestaties): no label outside its place, no sideways scroll. The four wide places have the size of the IT row, and the row of one looks like the rows of one on the Prestaties map. All eight places open, nl and en. No "komt nog" text on either home. The rendered field films still show five places (finding 2).
6. **Changed sentences.** All titles named in perf.conversation and in the new pointers exist, nl and en. Content: findings 1 and 3. The introduction, openers and both blurbs are true. The two hints follow the checklist: they point to the last sentence and do not give the sum or the numbers.
7. **Read-through of 12 lessons and 36 bank items, nl and en: sound.** Sums are right (70, 60, 12.5%). No contradiction found with the earlier modules on the points compared (about ten points for a chart, normal variation, rankings, numbers per person, blame). Calling in sick, personnel files, HR, works council and confidential adviser are careful, with "geen juridisch advies". Role plays are respectful; the learner is the consultant, or a team captain. Wording: finding 4.

## Checks

| Check | Result |
|---|---|
| Simulation, 8 modes, 200 seeds each | 1600 of 1600 |
| Slots old against new, nl and en | 8 of 8 kept |
| Learner states (passed, half done, two phones, both merge orders) | as expected |
| Rollback dry run, related tests | 278 of 278; both trees equal |
| Browser, 18 maps, 8 modules opened in nl and en | no fault |
| Validator on the fixed copy | passed |
| `npm test` on the fixed copy (once) | 2790 tests, 2788 pass, 0 fail, 2 skipped |
| `scripts/shellcheck.sh` on the fixed copy | ok |

## Not checked

- **The law source itself.** wetten.overheid.nl and the Autoriteit Persoonsgegevens both refused my request. The sentence on calling in sick matches what I know of the rule (an employer may not ask about the nature or cause of the illness).
- The Kluger and DeNisi, Edmondson and healthcare feedback sources: from memory only.
- The rest of `e2e/`, a real phone, a real sync server, the live site; English in dark mode.

## Fix: code

Applies on b57480090.

```diff
diff --git a/src/content/courses/openers.perf.js b/src/content/courses/openers.perf.js
index da6094edf..30767658e 100644
--- a/src/content/courses/openers.perf.js
+++ b/src/content/courses/openers.perf.js
@@ -389,7 +389,7 @@ export default {
       en: 'A crew has had its figures for months and nothing changes. At the Advanced level you learn what to do instead of asking for more effort. Sometimes you propose measuring it another way, discussing it less often or stopping.',
     },
     4: {
-      nl: 'Bij Expert gaat je feedback naar een fabrieksmanager. Zijn eerste reactie op rood bepaalt of mensen problemen blijven laten zien. Je kijkt een overleg lang mee, spreekt hem daarna onder vier ogen en kiest samen een gedrag om te oefenen.',
+      nl: 'Bij Expert gaat je feedback naar een plantmanager. Zijn eerste reactie op rood bepaalt of mensen problemen blijven laten zien. Je kijkt een overleg lang mee, spreekt hem daarna onder vier ogen en kiest samen een gedrag om te oefenen.',
       en: 'As an Expert you give feedback to a plant manager. His first reaction to red decides whether people keep showing problems. You observe a whole review, speak to him privately afterwards and pick one behaviour to practise together.',
     },
   },
```

## Fix: draft pairs

After these, run `node scripts/perfwire.mjs` for perf.rhythm, perf.behaviour and perf.conversation. Tested together with the diff.

`docs/superpowers/content/drafts/perf.rhythm/cadence.nl.js`
- Old: `dan is dat een ander gesprek (de les Als een afspraak niet is nagekomen van de module Gesprekken over prestaties).`
- New: `dan is dat een ander gesprek. Hoe je dat voert als de afspraak met jou was, staat in de les Als een afspraak niet is nagekomen van de module Gesprekken over prestaties.`

`docs/superpowers/content/drafts/perf.rhythm/cadence.en.js`
- Old: `that is another conversation (the lesson When an agreement was not kept in the module The conversations).`
- New: `that is another conversation. How to hold it when the agreement was with you is in the lesson When an agreement was not kept in the module The conversations.`

`docs/superpowers/content/drafts/perf.rhythm/daystart.nl.js`
- Old: `niet in de kring (de les Als een afspraak niet is nagekomen van de module Gesprekken over prestaties).`
- New: `niet in de kring. Was de afspraak met jou, zie dan de les Als een afspraak niet is nagekomen van de module Gesprekken over prestaties.`

`docs/superpowers/content/drafts/perf.rhythm/daystart.en.js`
- Old: `not in the circle (the lesson When an agreement was not kept in the module The conversations).`
- New: `not in the circle. If the agreement was with you, see the lesson When an agreement was not kept in the module The conversations.`

`docs/superpowers/content/drafts/perf.behaviour/red.nl.js`
- Old: `Hoe een leidinggevende op rood kan reageren, hoort bij de les`
- New: `Hoe je een leidinggevende helpt goed op rood te reageren, staat in de les`

`docs/superpowers/content/drafts/perf.behaviour/red.en.js`
- Old: `How a manager can react to red belongs to the lesson`
- New: `How to help a manager react well to red is in the lesson`

`docs/superpowers/content/drafts/perf.conversation/feedback.nl.js`
- Old: `Wilt u dat zo doen? Dan houd ik bij wanneer de orders binnenkomen en laat ik u dat over vier weken zien.`
- New: `Wil je dat zo doen? Dan houd ik bij wanneer de orders binnenkomen en laat ik je dat over vier weken zien.`

`docs/superpowers/content/drafts/perf.conversation/hold.nl.js`
- Old: `“Ja, mits het er is.”`
- New: `“Ja, als het binnen is.”`

`docs/superpowers/content/drafts/perf.conversation/hold.nl.js`
- Old: `vragen om trouw en niet om een feit.`
- New: `vragen om een belofte en niet om een feit.`

`docs/superpowers/content/drafts/perf.conversation/hold.nl.js`
- Old: `Wat je nu zegt, hoeft later niet in een opeengestapelde ergernis.`
- New: `Zeg je het nu, dan kan de ergernis zich niet opstapelen.`

`docs/superpowers/content/drafts/perf.conversation/hold.nl.js`
- Old: `Over één persoon wordt het een openbare rekening.`
- New: `Gaat het over één persoon, dan wordt het een openbare afrekening.`

`docs/superpowers/content/drafts/perf.conversation/hold.nl.js`
- Old: `Zwijgen en lopen kost jou.`
- New: `Zwijg je, dan blijf jij lopen.`

`docs/superpowers/content/drafts/perf.conversation/hold.nl.js`
- Old: `en dan houdt men fouten stil.`
- New: `en dan verzwijgen mensen hun fouten.`

`docs/superpowers/content/drafts/perf.conversation/hold.nl.js`
- Old: `maar telkens komt de eigenaar weer zichtbaar te liggen.`
- New: `maar elke keer wordt weer duidelijk van wie het is.`

`docs/superpowers/content/drafts/perf.conversation/hold.en.js`
- Old: `About one person it becomes a public account.`
- New: `About one person it becomes a public reckoning.`

`docs/superpowers/content/drafts/perf.conversation/intro.js`
- Old: `naar een fabrieksmanager.`
- New: `naar een plantmanager.`
