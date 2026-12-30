# Review of the validator repair of perf.variation (lessons)

## Re-review 1

Reviewed 23 Dec 2026, repair commit e54920646. Drafts were not edited. The replacements below were applied to a scratch copy and checked there.

### Verdict

Approved with small texts. No key changed, no carried recall slot changed, keys sit at the same options in nl and en.

### The checks

- **Changed sentences:** meaning and references hold. "de prijs van wachten", "voorlopige grenzen", "onder vier ogen" and "Doe de terugblik" read well. Only R1 and R2.
- **culture:** "Rood-groenrapport" / "Red-green report" is defined as the lesson uses it (`one`, recall 1) and is tappable where it first stands. The new wrong option in recall 0 is wrong by the lesson (an explanation always turns up, also for noise) and is a belief a colleague can hold; only its wording (R2). `readchart` pre 0 is fine.
- **Removed terms:** "Signaal" stays tappable in `normal`, where it is first needed, and `signals` explains it in its first card. It was the last term of `signals`, so no earlier term index moves, and with eight recall questions the lesson quiz makes no term question. `culture` does not use "Procesgedragkaart" in its text; the lesson is new, so nothing carries over.
- **Reordered select-all:** same key in nl and en; no explanation points at a place or counts options (react recall 3 and nextdata recall 2 now name what they mean).
- **Charts:** every chart item in the bank and the lessons can be answered from `chartText`; titles, series names or the stem give the unit of the axis. No text replacement.
- **Links:** no sentence names a lesson of a module that is not live at this wave. "Gedrag en prikkels" / "Behaviour and incentives" equals the title in F2.
- **Key length:** no changed item has a key that stands out.

### Checked with the replacements applied (scratch copy)

Validator passes, lint 0 findings for perf.variation, every term tappable. Node tests: 2462 pass, 7 fail (the stand-ins of the wiring script).

### R1. smallcounts count: "helpt perioden samennemen" reads badly (Minor)

It first reads as "helps periods pool". The term stays one piece, so it stays tappable.

- **nl** compare.nl.js, smallcounts, part count, teach
  - Old: `Bij kleine aantallen helpt perioden samennemen.`
  - New: `Perioden samennemen helpt bij kleine aantallen.`
- **en** compare.en.js, smallcounts, part count, teach
  - Old: `With small numbers, pooling periods helps.`
  - New: `Pooling periods helps with small numbers.`

### R2. culture r0: "Rood meteen navragen" is not natural Dutch, "Asking about red at once" neither (Minor)

- **nl** signal.nl.js, culture, recall 0
  - Old: `Rood meteen navragen is de snelste weg naar de oorzaak`
  - New: `Bij rood meteen doorvragen is de snelste weg naar de oorzaak`
- **en** signal.en.js, culture, recall 0
  - Old: `Asking about red at once is the quickest way to the cause`
  - New: `Asking at once when it is red is the quickest way to the cause`
