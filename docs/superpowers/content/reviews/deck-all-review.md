# Review: the card stack in every module (branch deck-all)

Date: 23 December 2026. Reviewed: 85075c372, df48d038c, 9fe1fecc1, 177e3fbe0, cd7fbe107, after merging release 792.

**Verdict: ready to go live**, after the usual CACHE and VERSION bump.

## Built during the review: small, quiet buttons (Merijn, 23 Dec)

- Back and next stay on every card as two small muted arrows in one low row (40 px): no word, fill, border or line. The tap area is 44 px. Screen readers hear "Vorige kaart" and "Volgende kaart".
- A filled button only where he must check, record, start or finish; it is no wider than its words. "Begin" on the trail and the level opener too.
- The gesture is shown once per phone: the card moves a little and one line says "Veeg voor de volgende kaart", until his first swipe (`ui.swipeSeen`, this device only, not synced). It does not show with a mouse.
- A swipe now also works on the header, a picture, a chart and an order question. A film, a figure and a running take keep their own gesture; the arrow stays there.
- A tap on a read card does nothing, so it is free for turning (model cards).

## Findings, fixed

| Severity | Finding | Fix |
|---|---|---|
| High | Every stack on the shelf opened the whole subject's reviews | A stack opens its own module, within the daily limit |
| High | Full screen without the phone's own full screen stayed inside the card and under the header | The card and header give way while it is open |
| Medium | A pinch or a text selection could turn the card | Both cancel the swipe; the selection stays |
| Medium | A voice card done before locked again after a new take | It never locks on a replay |
| Medium | Film text about 10 px on a 360 px phone | The film card runs edge to edge: 11.3 px at 360, 12.9 at 412 |
| Medium | Drawings 10.7 px at 320 px | Wider card on the smallest phones |
| Medium | Long words pushed 30-odd cards sideways at large text | Words break inside the card |
| Medium | Chart checks had moved to the old step flow only | Deck versions added |
| Low | "1 stapels te herhalen" | "1 stapel te herhalen" |

## Checked

- All 784 split lessons, nl and en: no text missing, doubled or out of order; one question card per micro lesson; no example cut; no question without the picture it needs.
- Every card drawn at 360 by 640 with text at 130 percent (nl), 360 by 640 (en) and 320 by 568 (nl): nothing sideways, no text under 11 px in a drawing, no tap area under 44 px. A long card scrolls inside itself (longest about 1,700 px at large text). With a two-line title at large text a card is 318 px high.
- Progress: a lesson half done in the old flow goes on where it was, reload keeps it, a replay earns nothing.
- Speed, processor slowed 4 times: a lesson opens in 54 to 76 ms, the first card in 21 to 31 ms, turning a card 29 to 43 ms median, 60 ms at most. Paintings load when needed.

## Left as it is

- The app does not use the browser history, so the phone's back gesture leaves the app from any screen, also in the middle of a lesson. Finished micro lessons are kept. This was so before the deck; going back to the trail is a good next step.
- On a course home without the guide's bubble Ken does not show; home-b redraws that screen.
- The shelf shows three stacks; the rest is a count without a button.
- On a trail with six stops the Begin button is partly below a 740 px screen. The first stop can be tapped too.
- One run of the micro set, while other work ran, said a mouse drag on a film turned the card. It did not come back in 12 separate runs and a full run; the cause is not known.

## Merge notes

- Browser suites: look for `.reel-next` and `.reel-prev`, not for the words "Verder" and "Terug" on a card. `server.deckOnly(null)` in e2e/serve.mjs puts the deck back everywhere. look.mjs runs the step flow's end check with the deck off, and finds the film card by `.film-stage`.
- `deckPeek` and `reelBack` are gone from i18n; `reelNextCard`, `reelPrevCard` and `deckSwipe` are new.
- model-cards: a turning card must act on a tap (`click`) only; the pager already eats the click that ends a swipe. It must leave buttons, terms and folds alone.
- home-b: keep `server.deckOnly(['eng.gridbasics'])` in smoke.mjs; both sides have a scene picture helper that could be one; rerun the guide, deckhome and coursehome tests.
- known-level: the trail shows a known lesson as not done, and level-up counts only passed lessons. Decide whether the trail gets a "known" mark; finishing a module through the check gives no level-up.
