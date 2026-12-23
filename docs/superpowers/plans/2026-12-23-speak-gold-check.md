# Speaking gold: the spoken check (not built)

Ruling: gold in a Speaking module needs the practice test plus one spoken recording he judges himself; earned medals stay (10 Dec Q8 B; 23 Dec S5 a).

## Today

`medalFor` (src/core/flair.js) gives gold for silver plus the final test at 90 percent or more (or an old perfect module check). That holds for `speak.words` and `speak.voice`: no recording is asked. No part of the check exists: no screen, no stored field, no sync, no text.

## Proposed small design (own builder and review)

1. Content: one set piece per module (nl and en) with its self-check items, next to the lessons. Voice: the 10 Dec set piece with its pictures shown. What you say: a 60 second update that ends in one clear request.
2. Screen: on the module screen, under the practice test, "Record your module piece". Reuse the record part of a lesson (record, listen back, self-check, one rating 1 to 5). Without a microphone: say it aloud and rate. No number is measured.
3. Store: `courses.speak.spoken[moduleId] = { ts, rating }`. Numbers only, no audio, no transcript. Cleaner in storage.js and sync.js (known module ids, integer 1 to 5), merge keeps the higher rating. No database change.
4. Rule: for subject `speak`, gold also needs `rating >= 4`, only for a module that has a set piece. A stored gold is never taken away (medals are stored and only rise).
5. Texts: `medalHow_gold` for Speaking names both steps; the module screen says which one is still open.

Until it ships: gold comes from the practice test alone, and a medal earned that way stays.
