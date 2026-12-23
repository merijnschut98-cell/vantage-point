# Review of the validator repair of perf.goals (lessons)

## Re-review 1

Reviewed 23 Dec 2026, repair commit c3f2ce9dc. Drafts were not edited. All replacements below were applied to a scratch copy and checked there.

### Verdict

Approved with small texts. One rewritten wrong option can be defended (R1). No key changed meaning, no carried recall slot changed.

### The checks

- **One right answer:** holds everywhere except `translate` recall 2 (R1). The other doubts hold: `wigfit` recall 2 and pre 0, `wigfit` practice 2, `stretch` recall 2, `okrstretch` recall 1, `wiglast` recall 0 are each still wrong for a reason the lesson teaches. `wigfit` pre 0 only reads badly (R12).
- **Explanations:** they still answer the options. One points at places (R4) and one "Deze drie" has nothing to refer to (R5). Both matter in a reordered question.
- **Carried recall slots** (`smart`, `targets`, `deming`, `hoshin`): no change in this commit.
- **Changed teach sentences:** meaning and references hold in nl and en, including `control`, `choice`, `clash`, `evidence`, `theatre`, `more`, `session` and `test`. Module names equal the titles in the wiring plan, F2. Only R10 and R11.
- **nl and en:** `ownership` pre 0 (R17), `okrwrite` pre 0 (R7), `okrbasics` recall 2 (R6).
- **Key length:** R2, R3 and R16. Other keys outside 15 percent are unchanged items or marginal.

### lintOk marks

All 51 read in both languages, and the lint rerun with the marks removed. It reports only `offtopic` and `absolute`. The `offtopic` ones are false alarms: the quoted options are plausible answers in other words. `deming` practice 1, `hoshin` practice 2 and `ogsmtest` practice 1 are false alarms too (select-all, the absolute word is in a right answer). `okrpay` recall 0 is the one waved-through option (R18). Note that a mark switches off every rule, length included: `stretch` recall 3 carries one and has a short key (R3).

### Checked with all replacements applied (scratch copy)

Validator passes, goals bank check 0 errors and lint 0 (the known warnings: no num and no gap item). Node tests: 2462 pass, 7 fail, the same 7 as without the replacements (stand-ins of the wiring script).

For the wiring: `tests/openers.test.js` allows no digit in an opener, and "4DX" is not on its list of allowed names. The real openers of topic `execution` must avoid the name or the list must get it.

### R1. translate r2: the new wrong option can be read as "one goal for the whole team" (Important)

Without "elk", "De teamleden eigenaar maken van een van de zes doelen" also means: put the members on one of the six. That is the key idea (pick one), so it is defensible.

- **nl** cascade.nl.js, translate, recall 2
  - Old: `De teamleden dit jaar eigenaar maken van een van de zes doelen`
  - New: `De zes doelen dit jaar over de teamleden verdelen`
- **en** cascade.en.js, translate, recall 2
  - Old: `Make team members the owner of one of the six goals this year`
  - New: `Split the six goals between the team members for this year`

### R2. wig c1: the key is clearly the shortest in nl (32 against 42 to 44) (Minor)

- **nl** execution.nl.js, wig, practice 1, option
  - Old: `'Breng het terug tot hooguit twee', `
  - New: `'Breng het terug tot hooguit twee doelen', `
- **nl** execution.nl.js, wig, practice 1, answer
  - Old: `answer: 'Breng het terug tot hooguit twee'`
  - New: `answer: 'Breng het terug tot hooguit twee doelen'`

### R3. stretch r3: the key is clearly the shortest in nl (34 against 42 to 62) (Minor)

- **nl** goal.nl.js, stretch, recall 3, option
  - Old: `'Niemand helpt nog bij zware orders', `
  - New: `'Niemand helpt de anderen nog bij zware orders', `
- **nl** goal.nl.js, stretch, recall 3, answer
  - Old: `answer: 'Niemand helpt nog bij zware orders'`
  - New: `answer: 'Niemand helpt de anderen nog bij zware orders'`
- **en** goal.en.js, stretch, recall 3, option
  - Old: `'Nobody helps with heavy orders any more', `
  - New: `'Nobody helps the others with heavy orders', `
- **en** goal.en.js, stretch, recall 3, answer
  - Old: `answer: 'Nobody helps with heavy orders any more'`
  - New: `answer: 'Nobody helps the others with heavy orders'`

### R4. okrbasics p0: the explanation points at places (checklist 14) (Minor)

- **nl** okr.nl.js, okrbasics, pre 0, why
  - Old: `De eerste is een objective; de andere twee zijn taken.`
  - New: `“Het team worden dat klanten vertrouwen” is een objective; het overleg en de werkinstructie zijn taken.`
- **en** okr.en.js, okrbasics, pre 0, why
  - Old: `The first is an objective; the other two are tasks.`
  - New: `“Become the team that customers trust” is an objective; the meeting and the work instruction are tasks.`

### R5. okrbasics c0: "Deze drie" has nothing to refer to in a reordered select-all (Minor)

- **nl** okr.nl.js, okrbasics, practice 0, why
  - Old: `Deze drie zeggen wat er daarna anders is.`
  - New: `De kernresultaten zeggen wat er daarna anders is.`
- **en** okr.en.js, okrbasics, practice 0, why
  - Old: `The three say what is different afterwards.`
  - New: `The key results say what is different afterwards.`

### R6. okrbasics r2: nl "een verbetering" is not the same claim as en "any", and can pass as true (Minor)

- **nl** okr.nl.js, okrbasics, recall 2
  - Old: `Omdat drie maanden genoeg is om een verbetering af te ronden`
  - New: `Omdat een verbetering na drie maanden klaar hoort te zijn`
- **en** okr.en.js, okrbasics, recall 2
  - Old: `Because three months is enough to finish any improvement`
  - New: `Because an improvement ought to be done within three months`

### R7. okrwrite p0: nl says weekly, en says Monday mornings (Minor)

- **en** okr.en.js, okrwrite, pre 0
  - Old: `Meet about late deliveries on Monday mornings`
  - New: `Hold a weekly meeting about late deliveries`

### R8. okrwrite c1: "A new objective weekly" is not English (Minor)

- **en** okr.en.js, okrwrite, practice 1
  - Old: `A new objective weekly`
  - New: `Picking a new objective weekly`

### R9. okrpay r1: "als het de gewaagde regels zijn" reads badly (Minor)

- **nl** okr.nl.js, okrpay, recall 1
  - Old: `als het de gewaagde regels zijn.`
  - New: `als het om de gewaagde regels gaat.`

### R10. okrpay reveal: the module link made the sentence a run-on (Minor)

- **nl** okr.nl.js, okrpay, part evidence, example reveal
  - Old: `haal HR erbij en kijk in de module Gedrag en prikkels, en zeg wat het bewijs niet vertelt.`
  - New: `haal HR erbij, kijk in de module Gedrag en prikkels en zeg wat het bewijs niet vertelt.`
- **en** okr.en.js, okrpay, part evidence, example reveal
  - Old: `bring in HR and look in the module Behaviour and incentives, and say what the evidence does not tell.`
  - New: `bring in HR, check the module Behaviour and incentives, and say what the evidence does not tell.`

### R11. wiglast after: "Dus, als ons advies voor de overdracht:" is not a sentence a person says (Minor)

- **nl** execution.nl.js, wiglast, part after, teach
  - Old: `Dus, als ons advies voor de overdracht: laat`
  - New: `Ons advies voor de overdracht is daarom: laat`
- **en** execution.en.js, wiglast, part after, teach
  - Old: `So, as our advice for the handover: let`
  - New: `Our advice for the handover is therefore: let`

### R12. wigfit p0: the rewritten wrong option reads badly in nl (Minor)

- **nl** execution.nl.js, wigfit, pre 0
  - Old: `Een fout is niet als van X naar Y te schrijven`
  - New: `Een fout past niet in de vorm “van X naar Y”`
- **en** execution.en.js, wigfit, pre 0
  - Old: `A fault cannot be written as from X to Y`
  - New: `A fault does not fit the form “from X to Y”`

### R13. wigrun r2: "de zestig cijfers" points at sixty figures that nobody mentioned (Minor)

- **nl** execution.nl.js, wigrun, recall 2
  - Old: `met trends van de zestig cijfers`
  - New: `met de trends van zestig cijfers`
- **en** execution.en.js, wigrun, recall 2
  - Old: `with trends for the sixty indicators`
  - New: `with the trends of sixty indicators`

### R14. wiglast r4: "Wilt u in uw teams ... beginnen" reads badly (Minor)

- **nl** execution.nl.js, wiglast, recall 4, option
  - Old: `'“Wilt u in uw teams op dezelfde dag beginnen?”']`
  - New: `'“Wilt u dat uw teams op dezelfde dag beginnen?”']`
- **nl** execution.nl.js, wiglast, recall 4, close
  - Old: `close: '“Wilt u in uw teams op dezelfde dag beginnen?”'`
  - New: `close: '“Wilt u dat uw teams op dezelfde dag beginnen?”'`

### R15. wiglast c1: "beslissen" without an object reads badly (Minor)

- **nl** execution.nl.js, wiglast, practice 1
  - Old: `De verhalen van de uitgever beslissen`
  - New: `De verhalen van de uitgever beslissen de zaak`

### R16. onepage c1: nl key is the shortest and less exact than en "would" (Minor)

- **nl** ogsm.nl.js, onepage, practice 1, option
  - Old: `'Niemand kiest het tegendeel, dus ze kiest niets', `
  - New: `'Niemand zou het tegendeel kiezen, dus ze kiest niets', `
- **nl** ogsm.nl.js, onepage, practice 1, answer
  - Old: `answer: 'Niemand kiest het tegendeel, dus ze kiest niets'`
  - New: `answer: 'Niemand zou het tegendeel kiezen, dus ze kiest niets'`

### R17. ownership p0: en "management bonus" is not nl "per manager" (Minor)

- **en** cascade.en.js, ownership, pre 0
  - Old: `Goals were linked to a yearly management bonus`
  - New: `Goals were linked to a yearly bonus per manager`

### R18. okrpay r0: the mark waves through a poor option ("only ... ever") (Minor)

The absolute claim is not a misconception the lesson teaches against; a test-wise learner drops it unread.

- **nl** okr.nl.js, okrpay, recall 0
  - Old: `Omdat alleen met toegezegde kernresultaten ooit te spelen valt`
  - New: `Omdat het spelen vooral bij de toegezegde kernresultaten zit`
- **en** okr.en.js, okrpay, recall 0
  - Old: `Because only committed key results can ever be gamed`
  - New: `Because gaming sits mainly with the committed key results`
- **nl** okr.nl.js, okrpay, recall 0, mark (no longer needed)
  - Old: `lintOk: 'the absolute claim is the misconception this option stands for',`
  - New: `// Wrong option reworded, no lint mark needed.`
- **en** okr.en.js, okrpay, recall 0, mark (no longer needed)
  - Old: `lintOk: 'the absolute claim is the misconception this option stands for',`
  - New: `// Wrong option reworded, no lint mark needed.`
