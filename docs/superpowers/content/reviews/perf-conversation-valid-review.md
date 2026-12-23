# Review of the validator repair of perf.conversation (lessons)

## Re-review 1

Reviewed 23 Dec 2026, repair commits 709ca0b3e and dbab327bd. Drafts were not edited. The replacements below were applied to a scratch copy and checked there with the validator, the lint, the bank check and termsense.

### Verdict

Approved with small texts. The repair changes no key, option, recall slot, practice item or bank item, and no changed sentence gives an answer away. R1 and R2 are older than this repair.

### The checks

- **Changed sentences:** true and the same meaning in nl and en, apart from R3 to R5. The other references hold.
- **coach, look:** "interpersoonlijk risico / interpersonal risk-taking" is Edmondson's own wording (1999), so it is closer to the source than the old sentence. It is plain enough, because the word can be tapped and the definition gives two examples from daily work. The card now says the answer of recall r1 almost word for word, but the module does the same elsewhere (coach private for coach r2, promise where for its recall), and the old card already gave it. The Dutch hint is the one real leak (R1).
- **promise, term:** "Niet nagekomen afspraak / Missed agreement" fits the lesson title, the cards, the questions, the `why` lines and the rubric. Repetition stays covered by the first, second and third time.
- **Terms:** all can be tapped in their own lesson. One wrong sense: "Patroon / Pattern" (R2). The other places in termsense are right in nl and en.
- **Research and law:** scope and source unchanged; the health, privacy and personnel file cards are untouched apart from "Bij het overdragen".
- **Links:** "De leidinggevende coachen in het overleg / Coaching the leader in the review" matches the lesson. The other lesson titles match. No perf module name is used in these lessons.
- **Charts:** the module has no chart items.

### R1. coach r1: the Dutch hint shows the answer (Minor, older than this repair)

The hint adds the definition of a term in the stem unless it contains the answer. The English definition contains the key, so it is held back. The Dutch one says "om ... te nemen" where the key says "voor", so it is shown.

- **nl** feedback.nl.js, coach, terms
  - Old: `def: 'De gedeelde overtuiging dat het team veilig is om interpersoonlijk risico te nemen, zoals een fout toegeven (Edmondson, 1999).'`
  - New: `def: 'De gedeelde overtuiging dat het team veilig is voor interpersoonlijk risico, zoals een fout toegeven (Edmondson, 1999).'`

### R2. promise twice: "patroon" opens a definition about a cause (Minor, older than this repair)

In promise the pattern is that the day has passed twice. The definition calls a pattern a cause, and the card then asks for the cause. A wider definition fits both lessons.

- **nl** talk.nl.js, dialogue, terms
  - Old: `def: 'Een oorzaak die steeds terugkomt, zoals materiaal dat elke maandag te laat is.'`
  - New: `def: 'Iets wat keer op keer terugkomt, zoals materiaal dat elke maandag te laat is.'`
- **en** talk.en.js, dialogue, terms
  - Old: `def: 'A cause that keeps coming back, like materials that are late every Monday.'`
  - New: `def: 'Something that keeps coming back, like materials that are late every Monday.'`

### R3. promise third: "escalating, to someone" reads badly (Minor)

- **nl** hold.nl.js, promise, third, teach
  - Old: `De derde keer ga je escaleren, naar iemand die kan beslissen, meestal zijn teamleider.`
  - New: `De derde keer ga je escaleren: je brengt het bij iemand die kan beslissen, meestal zijn teamleider.`
- **en** hold.en.js, promise, third, teach
  - Old: `The third time calls for escalating, to someone who can decide, usually his team lead.`
  - New: `The third time calls for escalating: you take it to someone who can decide, usually his team lead.`

### R4. nohelp reasons: "er" and "it" point at nothing (Minor)

The sentence opens a new block, after "which of four reasons is at play". Naming the number also gives "It comes too late" something to point to.

- **nl** feedback.nl.js, nohelp, reasons, teach
  - Old: `Ze hebben er geen invloed op, want`
  - New: `Ze hebben geen invloed op het cijfer, want`
- **en** feedback.en.js, nohelp, reasons, teach
  - Old: `They have no influence on it, because`
  - New: `They have no influence on the number, because`

### R5. task praise: "as you are with bad" is cut short (Minor, English only)

- **en** feedback.en.js, task, praise, teach
  - Old: `and be as exact as you are with bad.`
  - New: `and be as exact as you are with bad news.`
