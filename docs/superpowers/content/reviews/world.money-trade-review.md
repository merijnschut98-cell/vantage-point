# Review: world.money, topic Trade (23 December 2026)

Drafts: `docs/superpowers/content/drafts/world.money/trade.{nl,en}.js`. All questions were solved without keys first, in both languages; no key was wrong. The fixes are in the files.

| Lesson | Verdict |
|---|---|
| swap (Basis) | Good after small fixes |
| tariffs (Werkkennis) | Good after fixes: a logic error in the worked example, the sum replaced by a decision |
| shocks (Gevorderd) | Good after fixes: the model result and the sanctions debate reworded |
| geo (Expert) | Good after rework of the China card, the China shock card and one opinion question |

## High

1. tariffs, example: "Op het tarief na is de leverancier binnen de EU €8 goedkoper" says the opposite (the €8 includes the duty). Now "without the duty ... with it ...".
2. geo, jobs: the card explained the two China shock studies as "one looks at the place, the other at the country". Wrong: Feenstra, Ma and Xu also measured local areas. The difference is that they set jobs from all US exports against the losses. They also found the losses; the card now says so.
3. geo, china: China's account was not its own. The ministry asked the Netherlands not to abuse export controls and accused the US of stretching security, pressing allies and breaking the chain. That is now the card and the match pair.
4. shocks: the OECD figures read as measured. Now "a model in which all countries do that"; the guess asks about "that model". "No different from before" was a second defensible option (the report says little difference) and is gone.

## Medium

5. geo, controls: the US reason was "military systems and surveillance". The press release says advanced weapons, military decisions and human rights abuses.
6. geo, gallium: the December 2024 ban on exports to the US (suspended November 2025) was missing next to "not aimed at any country". Added under "why". The reading as a counter-move now has a source.
7. shocks, sanctions: Pape was one-sided. The co-author's reply is in; "since 1914" is now "1914 to 2000".
8. tariffs, reason: China's argument added (breaks the trade rules).
9. tariffs, r5: a sum that only tested a number is now a buying decision.
10. geo, r5: "the strongest thing against it" asked for an opinion. Now "what is the opponents' argument", with plausible options; supporters' answer in the explanation and in the example.
11. Seven hints gave the answer and were rewritten.

## Small

Tinbergen's Nobel Prize was shared and not for the gravity model. Rotterdam now 2025. CBS 2025 figures marked provisional and rounded. "10 percent standard duty on cars" removed (not confirmed). "Only ASML has EUV" is now "the only supplier".

## The writer's doubts

1. China's words: replaced by the commerce ministry (English site, and Xinhua for the statements of 1 July 2023 and 30 October 2024). No SCMP, Reuters, NBC or Global Times left.
2. Kraljic: no other lesson in `src/content/courses` teaches it, so nothing to link. The names are confirmed; the HBR text itself is behind a paywall.
3. CBS 2025 is a closed year with provisional figures. Kept, said once; the figures that matter (Belgium far ahead of the US, Germany on top, re-export almost half) survive a revision.
4. EUV: kept. It is the example that carries "chokepoint"; `checkBy` 2027-12-01.
5. OECD: see High 4.
6. Balance: each government now speaks with its own reason, and China and the US each also get the other's reading. China shock: fair now, see High 2. Sanctions: both sides.
7. The worked tariff example teaches: the duty flips which supplier is cheaper, and it is not the whole cost. The new r5 applies that to other numbers.

## Overlap, cards, charts, paintings

Make-or-buy stays in `eng.cost`; no repeat found with the money topics or the Performance modules. The model cards, chart requests and paintings in the README stand (customs union steps: own drawing).

## Checks

Scratch script over the drafts: lesson and part validator, dangling references, select-all order, question lint, key length, key positions equal in nl and en: 0 findings. Keys by position 6, 6, 7, 7. No card over 480 characters. Not run: the app suites and browser tests (the topic is not wired).

## Still doubtful

- Pape's own wording: only the abstract of the 1998 exchange was opened.
- "Widely seen as a counter-move" rests on a commentary by China's state news agency.
- The Kraljic names rest on an encyclopaedia.
