# Review: long worked examples on two cards (split-cards)

24 December. Commits read: 90f35883a (code), 5c9870cfd and fda1e6b26 (40 examples, nl and en), 58d4d4b5a (robot film sentence). All 40 pairs read in Dutch and in English.

## Code
- Progress: nothing stores a card index. The record knows micro lessons; the trail and the resume card are computed from the cards at that moment. Someone halfway, or passed before the update, starts at the first half and is not locked (tested).
- "Card x of y", XP, swipe back: from the same card list, XP per micro lesson, so unchanged by an extra card. A lesson without `split` gives the same cards as before (tested).
- Faded: card 1 only reads; the question, the lock and the answer are on card 2.
- Films, term checks, the question generator and the coach read the example as one text. There is no search and no reading aloud of lessons.
- Repaired: a split that stood twice, or in the middle of a word, still cut the text in the app. Now there is one rule, used by the app and the validator: once in the text, at the start of a word, with text before it; otherwise one whole card.
- Repaired: the guess which half a picture belongs to is out. It had no test and no split example has a picture of its own. Pictures stand on the second card (tested).
- Added: the validator refuses a first card that does not end with a whole sentence.
- Look check: `long-example` looks at both cards and compares each with its half of the text.

## Content (repaired in nl and en unless noted)
| Example | Was | Now |
|---|---|---|
| process.types (nl) | "van 0,1 m³ 0,1 / 18 uur": two numbers ran together | the volume in brackets |
| improve.kaizen | 23 per operator, target only on card 1 | "23 kleppen ..., boven het doel van 22" |
| gridops.outage | "alle 1.800", of what? | "alle 1.800 klanten" |
| approach.families | "kan ook zo" | "kun je ook zo aanpakken" |
| stuck.buytime | "op die vraag de bandbreedte" | "de bandbreedte van de besparing" |
| lead.feedback | "over het antwoorden namens je teamleiders": wooden, and they are his team leads | a full sentence |
| lead.listen | the work preparer without his doubt | "de sceptische werkvoorbereider" |
| negotiate.interests | "geen dag extra" of what? | "over je gereedheidscheck" |
| negotiate.no | "Stap voor stap antwoord je je" | "Je antwoordt je engagement manager stap voor stap" |
| portfolio.prioritise | "E onbekend" | "E (dashboard) onbekend" |
| portfolio.benefits | crept back, without numbers | "van 45 naar 70 minuten" |

The other 29 read well on their own. No number, step or term was lost; the one faded example (itproject.change) keeps a question that fits card 2.

## With card-room
A trial merge has no conflict and `npm test` passes there. Cards that fit without scrolling, 80 per language (40 examples, two cards):

| | nl 360 x 740 | nl 412 x 892 | en 360 x 740 | en 412 x 892 |
|---|---|---|---|---|
| card-room variant A | 57 | 79 | 67 | 79 |
| look of today | 23 | 62 | 31 | 71 |

With A almost every card that is too long is a second card: it also carries the closing line of the lesson. Half of those miss by about two lines. The robot example is the exception: a figure stands under it.
