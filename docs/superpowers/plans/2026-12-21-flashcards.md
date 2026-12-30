# Flashcards (lesson question flow) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** In the pilot module's lesson deck every question is a flashcard: a wrong try buzzes and locks that option, a right answer flips the card to the why, cards missed come back once at the end of the lesson, and XP is 2 / 1 / +1 per card.

**Architecture:** A pure card machine (`src/core/cards.js`) and three small storage helpers (`src/core/micro.js`) carry the rules; `applyPart` takes per-card XP and a new `applyTopUp` settles a repeat card. A new renderer `src/ui/flashquiz.js` (on DOM helpers in `src/ui/flashcard.js`) replaces the `inline` path of `renderQuiz`, which is deleted; the non-inline quiz (due sessions, tests, unsplit lessons, split lessons outside the pilot) is not touched. `src/core/reel.js` gets one new card kind, `again`, and the pager a `skip` predicate. Everything new is reached only through `reelMode` in `src/ui/lesson.js`.

**Tech Stack:** Vanilla ES modules, `node --test` with `tests/fixtures/fakedom.js`, standalone Playwright scripts in `e2e/*.mjs`, `styles.css`, service worker `sw.js`.

**Spec:** `docs/superpowers/specs/2026-12-21-flashcards-design.md`. Owner decisions (binding over the spec): `.superpowers/sdd/2026-12-21-deck/flashcards/decisions.md`, last section, plus the two answers Merijn gave to the plan review on 21 Dec (D10 and D11 below). Plan review: `.superpowers/sdd/2026-12-21-deck/flashcards/plan-review.md`; how each finding was handled is in "Review response" at the end. Mock: `.superpowers/sdd/2026-12-21-deck/flashcards/mock.html` (cards 1 to 5 and 7 to 10 are binding for layout; card 6 is void, see below).

## Decisions: where the spec is overruled or silent

Executors read the spec, then apply these. Each line wins over the spec text it names. D1, D2, D10 and D11 are the owner's own answers; they are not open for a builder or reviewer to change.

| # | Spec says | This plan does | Why |
|---|---|---|---|
| D1 | 2.5, 3, 5.3: the open card is self-graded (`Ja` / `Nog niet helemaal`), earns 2 / 1 XP, joins the repeat series, has id `#x<part>` | The open card flips to the model answer and that is all: no self-grade buttons, no chip, no Ken, no XP, never in the series, no `#x` id anywhere. `Draai om` unlocks the card. Keys `fcSelfAsk`, `fcYes`, `fcNotQuite`, `fcYesLine`, `fcNotQuiteLine` are not added. Mock card 6's question and buttons are not built | Owner decision "No XP, no repeat" |
| D2 | 3: option B (20 XP, "Volle XP") as an alternative | Option A only: 2 / 1 / +1, lesson bonus 5 | Owner decision |
| D3 | 6.2: id pattern `#[rcpx]` | `#[rcp]` | D1: there is no `x` card |
| D4 | 4: the `/* Deck flashcard */` block goes after `/* Deck pager */` | It takes the place of `/* Deck question */` (between `/* Deck level-up */` and `/* Deck trail */`) | `tests/reelpager.test.js` ("the Deck pager CSS block…") requires the pager block to be the last Deck block and to hold only `deck-pg-*` keyframes |
| D5 | 2.2 / mock: the wrong option gets a 2 px `--bad` border with 11 px padding | `outline: 2px solid var(--bad); outline-offset: -2px` | `tests/typespacing.test.js` keeps padding on the 4 px grid; an outline does not shift the text |
| D6 | 7, 8, 11: `lessonView` loses the walked line, gist and place line; `doneView` loses `guessCard` | Only when `lessonView` is called with `minimal: true`, which `lesson.js` passes in `reelMode` only | Pilot first: the end screen of every other module stays as it is |
| D7 | 5.4 / test 21: after leaving the series at 1 of 2, the resumed card reads "kaart 2 van 2" | It reads "kaart 1 van 1": the header counts the cards still to do | The series is rebuilt from what is pending; settled cards are gone |
| D8 | 11: `startCards`, `answerCard`, `revealCard` live in `course.js`; `shuffleNew` in `flashcard.js` | The card machine and the reshuffle live in the new `src/core/cards.js` | `course.js` is 924 lines; the machine is pure and stands alone |
| D9 | 2.2: `fcReveal` key | The existing key `reveal` ("Laat het antwoord zien") is reused; new key `fcWrongCheck` for the live line of a wrong check | Same copy already exists; the spec has no live line for check kinds |
| D10 | 5.1 says what is kept once a micro lesson completes; it is silent on one left before its last card | A micro lesson left halfway starts over clean: its first card again, every card a fresh first try worth 2 XP, also a card that was missed before leaving. Nothing is credited and nothing is stored (no XP, no `again`, no part record) until its last card is done | Owner decision, 21 Dec (plan review question 1, option A: "Start over clean") |
| D11 | 2.2 and 3 list gap and num with the check kinds; the owner's earlier answer "typed (open) questions: no XP, no repeat" could be read to include them | Fill-in-the-word (`gap`) and number (`num`) questions are ordinary cards: 2 / 1 / +1 XP, "Laat het antwoord zien" after two wrong checks, and they come back in the repeat series. Only the open sentence question (the faded example, D1) has no XP and no repeat | Owner decision, 21 Dec (plan review question 2, option A: "Ordinary cards") |

## Global Constraints

- **Pilot only.** New behaviour runs only when `reelOn(moduleId)` is true (`REEL_MODULES` in `src/core/reel.js`, today `['eng.gridbasics']`; do not change the list). How: `reelMode` in `renderLesson` is the only caller of `renderFlashQuiz`, the `again` card, the `Herhaling` stop, `cards` in `applyPart`, `applyTopUp` and `lessonView({ minimal: true })`. `applyPart` without `cards` and `lessonView` without `minimal` behave exactly as today. Modules outside the pilot, unsplit lessons, due sessions, practice tests and level tests must produce the same DOM and the same state as before; `tests/lessonreel.test.js` "a module that is not in the pilot keeps the old flow with its finish moment" stays green untouched.
- **XP, exact.** Card right on the first try 2 (`CARD_XP`); right after one or more wrong tries 1 (`CARD_HALF`); revealed 0; pre guess 0; open card 0. This holds for every judged kind, `gap` and `num` included (D11). A micro lesson's card XP is credited once, when its last card is done, the first time only and never after `passed`. Before that moment nothing is credited or stored: a micro lesson left halfway starts over with fresh tries (D10). Lesson bonus 5 as today. Repeat series: right in one go +1, once per card ever; otherwise 0. **Replay of a passed lesson gives 0 XP** for every card and stores nothing in `again`; the only XP a replay can still give is +1 for a card that was already pending from the first run, once. The most a lesson can ever give is `2 × cards + 5`.
- **Storage.** New data lives only in `state.courses[subject].lessons[lessonId].again = { q, got, lost }` (arrays of question ids). No new Supabase table, column, policy or migration; RLS unchanged. Stored and remote values are untrusted: they pass `cleanAgain` on load (`cleanLessonParts`) and on merge (`mergeLesson`), ids are only compared, never written to the DOM.
- **Security.** No `innerHTML` (`h(..., { html })`) for any new node; every string goes in as a child of `h()` (a text node). The typed open answer is never stored, synced or logged. The service worker caches no user data; the only `sw.js` changes are new source files in `SHELL` and the `CACHE` bump. No secrets.
- **CSS guards.** All new motion CSS sits in the `/* Deck flashcard */` block, before `/* ---- v16 flair`. Keyframes are named `deck-fc-*` or `deck-buzz`; no name contains `shake` or `pulse`. One easing, `cubic-bezier(.2,.8,.2,1)`. No `forwards`, no `both`, no `infinite`. Radius at most 14px (use `--radius-lg` / `--radius-sm`). Font sizes are tokens, spacing on the 4 px grid, no hex colours, no gradients. Only `transform` and `opacity` animate.
- **Reduced motion.** JS never waits on `animationend` or `transitionend`. `reducedMotion()` (`src/ui/motion.js`) is read at the moment of the flip, not at module load. Reduced: the back replaces the front at once with `.fc-fade` (opacity only), the buzz class is not added and the brick outline plus label carry the wrong try.
- **Accessibility.** Result text goes to a polite live region; a locked wrong option is `aria-disabled="true"` (not `disabled`) and its handler returns early; after a flip focus goes to the back's heading only when focus was inside the card; every gesture has a button and a key.
- **Copy** is Dutch and English in `src/i18n.js`, the same keys in both, no exclamation marks, no emoji (`tests/brand.test.js`, `tests/i18n.test.js`).
- **Process.** Test first. All 21 tasks run in one worktree on a feature branch `flashcards`, cut from the tip of `claude/improvisation-practice-game-voon91` (44ca230 or later); the tasks run one after the other, each on the previous task's commit. Nothing from this plan is committed to the working branch before Task 21: `pages.yml` deploys on every push to that branch and needs the `e2e` job, and other streams push there daily. The integrator merges `flashcards` into `claude/improvisation-practice-game-voon91` only after Task 21 Step 4 is green, then pushes; builders commit and never push. No model names in commit bodies. Every new file under `src/` is added to `SHELL` in `sw.js` in the task that creates it (`tests/sw.test.js` fails otherwise). `CACHE` is bumped once, in the last task. Every task ends on `npm test` → `# fail 0`. `e2e/micro.mjs` and `e2e/look.mjs` are not run from Task 6 to Task 18 and are known red from Task 12; they are repaired in Tasks 19 and 20. One line per finished agent in `docs/superpowers/plans/model-ledger.md`.
- **The fake DOM** (`tests/fixtures/fakedom.js`) is what every unit test and therefore every line of new UI code runs on. It parses only `.a`, `.a.b`, `tag`, `tag.a`, `[attr]`, descendant chains of those, and a lone `[attr="v"]`. It **throws** on a comma list and on `[attr="v"]` joined to a class or tag. Its elements have no `contains()`, no `select()`, no `scrollIntoView()`; `CSS.supports` is undefined. So in `src/` and in `tests/`: one selector per `querySelector` call (`a.querySelector('.x') || a.querySelector('.y')`), read an attribute value with `getAttribute` instead of selecting on it, walk `parentNode` instead of `contains`, and call `select`, `scrollIntoView` and `CSS.supports` only behind a `typeof … === 'function'` check. Do not extend the fake DOM in this plan. `e2e/*.mjs` runs in a real browser and may use any selector.
- **Models.** Each task names its builder model and its reviewer model. Reviews of storage, sync, XP and shared code are `opus`; the rest `sonnet`. A task sent back three times goes one tier up.
- **Accepted edges** (decided, do not "fix" and do not report as a bug): (a) a learner can dodge half XP by leaving a micro lesson after a miss and coming back: that follows from D10 and the owner chose it; (b) two devices that each top up the same card offline get one top-up's XP (XP merges by `max`); (c) a client from before this plan keeps one side's `again` whole when it merges, so it can drop a `got` entry: that settled card then comes back as pending and can pay its +1 a second time, at most once per sync done by such an old client; (d) two devices that each do the same micro lesson offline can end one XP apart from each other's count, so a lesson total can land one above `2 × cards + 5`; (e) the series header counts remaining cards (D7).

## Review Focus

1. **Leaving in the middle of a flip.** A swipe, the header cross or a closed tab during the 375 ms after a right answer must lose nothing: the card's XP, the micro lesson and a top-up are saved the moment the answer is judged, before any timer. (Task 10, test "the result is reported before the flip timers".)
2. **A poisoned `again` field.** A stored or synced `again` with 10,000 ids, HTML strings, numbers, nested objects or a `__proto__` key loads as a clean record or no field, in bounded time, and never reaches the DOM. (Task 2 `cleanAgain` tests, Task 3 load and merge tests.)
3. **Content changed after ids were stored.** A pending id whose question no longer exists is ignored: no `Herhaling` stop when nothing valid is pending, never an empty series card, no crash. (Task 5 `seriesOf` test, Task 16 trail test, Task 17 skip test.)
4. **Fast fingers.** A second tap on the right option, a tap on another option during the flip, a tap on a locked option and Enter on an `aria-disabled` option change nothing and award nothing twice; `applyTopUp` for an id already settled is a no-op. (Task 10 "taps during the flip are ignored", Task 5 "applyTopUp twice".)
5. **Long content on a small phone.** At 320 × 640, a question with four long options, a hint panel and two "Niet goed" labels: every option can be scrolled fully into view inside the card, the sticky row never covers the last one at the scroll end, nothing scrolls sideways. (Task 19, section `flashSection(320)`.)

## File map

| File | Responsibility after this plan |
|---|---|
| `src/core/micro.js` | + `CARD_XP`, `CARD_HALF`, `AGAIN_CAP`, `AGAIN_ID`, `cleanAgain`, `mergeAgain`, `pendingAgain` |
| `src/core/cards.js` (new) | The card machine: `startCard`, `tryCard`, `revealCard`, `cardXp`, `cardFirstTry`, `canReveal`, `againOrder` |
| `src/core/course.js` | `applyPart` takes `cards`; new `applyTopUp`, `lessonCards`, `seriesOf` |
| `src/core/storage.js`, `src/core/sync.js` | clean and merge `again` |
| `src/core/reel.js` | card kind `again`, gated |
| `src/ui/reelpager.js` | option `skip(i)` |
| `src/ui/flashcard.js` (new) | DOM helpers: `flipTo`, `buzz`, `markWrongOption`, `backFace`, `autoGrow`, `selectAll` |
| `src/ui/flashquiz.js` (new) | `renderFlashQuiz`: the questions of one card as flashcards |
| `src/ui/quizkinds.js` | bodies take `shuffle` and return `markWrong(grade)` |
| `src/ui/quiz.js` | `inline` path, `quizRecap`, answer sheet removed; exports `answerNode`, `guessSteps`, `hintLines`, `KIND_LABEL` |
| `src/ui/lesson.js` | reel: flash quiz card, quiet row, one-line header, flipping pre card, open card, `again` card, run XP, minimal end screen |
| `src/ui/lessontrail.js` | `Herhaling` stop, `Klaar` without a number, the card total without the repeat card |
| `src/ui/lessonview.js` | option `minimal` |
| `src/i18n.js`, `styles.css`, `sw.js` | copy, the `/* Deck flashcard */` block, `SHELL` and `CACHE` |

---

### Task 1: Copy (i18n keys)

**Model:** haiku (mechanical, one file, full text below, a check that must pass). **Review:** sonnet.

**Files:**
- Modify: `src/i18n.js` (the `en` table near line 85 and the `nl` table near line 761, next to `reelNext`)
- Test: `tests/i18n.test.js` (add one test)

**Interfaces:**
- Produces: these keys, used by Tasks 8 to 18 through `app.t(key, ...args)`.

- [ ] **Step 1: Write the failing test** in `tests/i18n.test.js`:

```js
test('flashcard copy exists in nl and en', () => {
  const nl = translator('nl'); const en = translator('en');
  assert.equal(nl('fcCount', 1, 2), 'Vraag 1 van 2');
  assert.equal(en('fcCount', 1, 2), 'Question 1 of 2');
  assert.equal(nl('fcRightTry', 2), 'Goed, in poging 2');
  assert.equal(nl('againHead', 1, 3), 'Herhaling · kaart 1 van 3');
  assert.equal(nl('trailAgainSub', 1), '1 kaart');
  assert.equal(nl('trailAgainSub', 3), '3 kaarten');
  assert.equal(en('xpChip', 2), '+2 XP');
  for (const k of ['fcWrong', 'fcWrongLive', 'fcWrongCheck', 'fcRight', 'fcWhy', 'fcComesBack', 'fcAnswer', 'fcTurn', 'fcYouWrote', 'fcModel', 'fcGuessLabel', 'fcGuessLine', 'fcGuessBtn', 'againIntro', 'againIntroPractice', 'againMore', 'againNone', 'trailAgain', 'trailAgainGo']) {
    assert.notEqual(nl(k), k); assert.notEqual(en(k), k);
  }
});
```

(Import `translator` the way the file already imports `STRINGS`.)

- [ ] **Step 2: Run** `node --test tests/i18n.test.js`. Expected: FAIL (`fcCount` returns its key).

- [ ] **Step 3: Add the keys.** Exact text, nl then en:

| Key | nl | en |
|---|---|---|
| `fcCount: (k, n) =>` | `` `Vraag ${k} van ${n}` `` | `` `Question ${k} of ${n}` `` |
| `fcWrong` | `Niet goed` | `Not right` |
| `fcWrongLive` | `Niet goed. Kies een ander antwoord.` | `Not right. Pick another answer.` |
| `fcWrongCheck` | `Niet goed. Pas je antwoord aan en controleer opnieuw.` | `Not right. Change your answer and check again.` |
| `fcRight` | `Goed` | `Right` |
| `fcRightTry: (n) =>` | `` `Goed, in poging ${n}` `` | `` `Right, on try ${n}` `` |
| `fcWhy` | `Waarom` | `Why` |
| `fcComesBack` | `Deze kaart komt aan het eind van de les nog één keer terug.` | `This card comes back once more at the end of the lesson.` |
| `fcAnswer` | `Het antwoord` | `The answer` |
| `fcTurn` | `Draai om` | `Turn over` |
| `fcYouWrote` | `Jij schreef` | `You wrote` |
| `fcModel` | `Zo zou je het kunnen zeggen` | `One way to put it` |
| `fcGuessLabel` | `Jouw gok` | `Your guess` |
| `fcGuessLine` | `Hou hem vast. Aan het eind van de les kom je erop terug.` | `Hold on to it. You’ll come back to it at the end of the lesson.` |
| `fcGuessBtn` | `Gok` | `Guess` |
| `againHead: (k, n) =>` | `` `Herhaling · kaart ${k} van ${n}` `` | `` `Once more · card ${k} of ${n}` `` |
| `againIntro` | `Deze kaarten gingen niet in één keer goed. Nu in één keer goed: +1 XP.` | `These took more than one try. Right in one go now: +1 XP.` |
| `againIntroPractice` | `Deze kaarten gingen niet in één keer goed. Nog één keer.` | `These took more than one try. Once more.` |
| `againMore` | `+1 XP erbij` | `+1 XP more` |
| `againNone` | `Deze keer geen extra XP.` | `No extra XP this time.` |
| `trailAgain` | `Herhaling` | `Once more` |
| `trailAgainSub: (n) =>` | `` n === 1 ? '1 kaart' : `${n} kaarten` `` | `` n === 1 ? '1 card' : `${n} cards` `` |
| `trailAgainGo` | `Verder met de herhaling` | `Continue the repeat` |
| `xpChip: (n) =>` | `` `+${n} XP` `` | `` `+${n} XP` `` |

Do not remove or change any existing key in this task.

- [ ] **Step 4: Run** `node --test tests/i18n.test.js tests/brand.test.js`. Expected: PASS. Then `npm test`, expected `# fail 0`.

- [ ] **Step 5: Commit** `git add src/i18n.js tests/i18n.test.js && git commit -m "Flashcards: copy in nl and en"`

---

### Task 2: The `again` field: clean, merge, pending

**Model:** sonnet. **Review:** opus (stored data, untrusted input).

**Files:**
- Modify: `src/core/micro.js` (keep it import-free)
- Test: `tests/micro.test.js`

**Interfaces:**
- Produces:
  - `CARD_XP = 2`, `CARD_HALF = 1`, `AGAIN_CAP = 24`
  - `AGAIN_ID = /^[a-z][a-z0-9._-]{0,80}#[rcp]\d{1,3}$/`
  - `cleanAgain(v) -> { q: string[], got: string[], lost: string[] } | null`
  - `mergeAgain(a, b) -> { q, got, lost } | null`
  - `pendingAgain(rec) -> string[]` (`rec` is a lesson record or anything)

- [ ] **Step 1: Write the failing tests** in `tests/micro.test.js` (import the new names from `../src/core/micro.js`):

```js
const A = 'eng.gridbasics.balance#r3'; const B = 'eng.gridbasics.balance#c1'; const P = 'eng.gridbasics.balance#p0';

test('cleanAgain keeps well-formed ids only, in the three known lists', () => {
  assert.equal(cleanAgain(null), null);
  assert.equal(cleanAgain([A]), null);
  assert.equal(cleanAgain('x'), null);
  assert.equal(cleanAgain({ q: [] }), null, 'an empty q removes the field');
  assert.equal(cleanAgain({ q: 'nope', got: [A] }), null);
  assert.deepEqual(cleanAgain({ q: [A, B, A, 7, null, '<img src=x onerror=1>', 'eng.x#x1', 'ENG.x#r1', `${'a'.repeat(200)}#r1`, 'eng.x#r1234'], got: [B, 'eng.other#r0'], lost: [B, A], evil: 1 }),
    { q: [A, B], got: [B], lost: [A] }, 'dedupe, drop bad ids and unknown keys, got and lost inside q, an id in both keeps got');
  assert.deepEqual(cleanAgain({ q: [P] }), { q: [P], got: [], lost: [] });
});

test('cleanAgain caps each list at 24 and survives a hostile value', () => {
  const many = Array.from({ length: 10000 }, (_, i) => `eng.a.b#r${i % 1000}`);
  const out = cleanAgain({ q: many, got: many, lost: many });
  assert.equal(out.q.length, 24); assert.ok(out.got.length <= 24); assert.equal(out.lost.length, 0);
  const poisoned = JSON.parse('{"__proto__":{"q":["eng.a.b#r1"]},"q":["eng.a.b#r2"],"got":{"length":3}}');
  assert.deepEqual(cleanAgain(poisoned), { q: ['eng.a.b#r2'], got: [], lost: [] });
  assert.equal({}.q, undefined, 'nothing leaked onto Object.prototype');
});

test('mergeAgain is a sorted union; got wins over lost; it is commutative and idempotent', () => {
  const x = { q: [B, A], got: [A], lost: [] }; const y = { q: [P, A], got: [], lost: [A, P] };
  const m = mergeAgain(x, y);
  assert.deepEqual(m, { q: [B, P, A].sort(), got: [A], lost: [P] });
  assert.deepEqual(mergeAgain(y, x), m);
  assert.deepEqual(mergeAgain(m, m), m);
  assert.deepEqual(mergeAgain(x, undefined), { q: [A, B].sort(), got: [A], lost: [] });
  assert.equal(mergeAgain(undefined, 'junk'), null);
});

test('pendingAgain is q minus got minus lost, and [] for anything malformed', () => {
  assert.deepEqual(pendingAgain({ again: { q: [A, B, P], got: [A], lost: [P] } }), [B]);
  assert.deepEqual(pendingAgain({ again: 'x' }), []);
  assert.deepEqual(pendingAgain(null), []);
});
```

- [ ] **Step 2: Run** `node --test tests/micro.test.js`. Expected: FAIL, `cleanAgain is not a function`.

- [ ] **Step 3: Implement** the three functions and four constants in `src/core/micro.js`, under the `cleanParts` line. Rules the tests do not fully pin: read `v.q`, `v.got`, `v.lost` as own properties only (`Object.hasOwn`); a list that is not a real array counts as `[]`; filter with `typeof x === 'string' && AGAIN_ID.test(x)`; dedupe keeping the first, in bounded time: collect `q` into a `Set` and stop scanning the input the moment `AGAIN_CAP` valid ids are in it (no `indexOf` or `includes` inside a loop over the input); `got` and `lost` are each one pass over their input, kept when the id is in that set, deduped through a `Set` of their own; `lost` never holds an id that is in `got`; always return a fresh literal `{ q, got, lost }`. `mergeAgain` cleans both sides, unions each list, sorts with the default string sort, and passes the result through `cleanAgain` again. `pendingAgain` goes through `cleanAgain(rec && rec.again)`.

- [ ] **Step 4: Run** `node --test tests/micro.test.js`. Expected: PASS.

- [ ] **Step 5: Commit** `git add src/core/micro.js tests/micro.test.js && git commit -m "Flashcards: the again field, cleaned and merged"`

---

### Task 3: `again` on load and in the sync merge

**Model:** sonnet. **Review:** opus (storage and sync).

**Files:**
- Modify: `src/core/storage.js` (`cleanLessonParts`), `src/core/sync.js` (`mergeLesson`)
- Test: `tests/micro-storage.test.js`, `tests/micro-sync.test.js`, `tests/micro-oldclient.test.js`

**Interfaces:**
- Consumes: `cleanAgain`, `mergeAgain` (Task 2).
- Produces: `cleanLessonParts(rec)` also cleans `rec.again` (a record with neither `parts` nor `again` still comes back as the same object); `mergeLesson` sets `out.again = mergeAgain(a.again, b.again)` or deletes the key. The remote row is already covered: `clean(r)` in `sync.js` runs `cleanLessons`.

- [ ] **Step 1: Write the failing tests.**

`tests/micro-storage.test.js` (reuse the file's own way of loading a stored state):

```js
test('load cleans a malformed again and keeps a valid one', () => {
  const A = 'eng.sample.grid#r1';
  const bad = loadWith({ 'eng.sample.grid': { opened: 1, again: { q: [A, '<b>', 5], got: ['nope#r1'], lost: 'x', extra: true } } });
  assert.deepEqual(bad['eng.sample.grid'].again, { q: [A], got: [], lost: [] });
  const gone = loadWith({ 'eng.sample.grid': { opened: 1, again: 'junk' } });
  assert.ok(!('again' in gone['eng.sample.grid']));
  const same = loadWith({ 'eng.sample.grid': { opened: 1, parts: { push: { ts: 5, ok: true } }, again: { q: [A], got: [A], lost: [] } } });
  assert.deepEqual(same['eng.sample.grid'].again, { q: [A], got: [A], lost: [] });
});
```

`loadWith(lessons)` is a local helper: build a state with `courses.eng.lessons = lessons`, `save` it to an in-memory backend, `load` it and return `courses.eng.lessons`.

`tests/micro-sync.test.js` (uses the file's `withLesson` and `mergeStates`):

```js
const againOf = (m, id = 'eng.sample.grid') => m.courses.eng.lessons[id].again;
test('again merges as a union; a card settled on either device stays settled; got beats lost', () => {
  const A = 'eng.sample.grid#r1'; const B = 'eng.sample.grid#c0'; const C = 'eng.sample.grid#r4';
  const local = withLesson({ passed: 9, again: { q: [A, B], got: [A], lost: [] } });
  const remote = withLesson({ passed: 9, again: { q: [A, C], got: [], lost: [A, C] } });
  const m = mergeStates(local, remote);
  assert.deepEqual(againOf(m), { q: [B, C, A].sort(), got: [A], lost: [C] });
  assert.deepEqual(againOf(mergeStates(remote, local)), againOf(m));
  assert.deepEqual(againOf(mergeStates(m, m)), againOf(m));
});
test('a malformed remote again is dropped, the local one kept; neither side having one leaves no key', () => {
  const A = 'eng.sample.grid#r1';
  const m = mergeStates(withLesson({ again: { q: [A], got: [], lost: [] } }), withLesson({ again: { q: ['<script>'], got: 7 } }));
  assert.deepEqual(againOf(m), { q: [A], got: [], lost: [] });
  assert.ok(!('again' in mergeStates(withLesson({ opened: 1 }), withLesson({ opened: 2 })).courses.eng.lessons['eng.sample.grid']));
});
test('two devices top up the same card offline: XP is the larger total, never the sum', () => {
  const A = 'eng.sample.grid#r1';
  const a = { ...withLesson({ passed: 9, again: { q: [A], got: [A], lost: [] } }), xp: 26 };
  const b = { ...withLesson({ passed: 9, again: { q: [A], got: [A], lost: [] } }), xp: 26 };
  assert.equal(mergeStates(a, b).xp, 26);
});
```

`tests/micro-oldclient.test.js`: add "the old client keeps an again field it does not know through its own load and save" (mirror the first test of the file with `again: { q: [A], got: [], lost: [] }` and `deepEqual` after `reloadOld`), and "an old client's merge keeps one side's again whole; the next new merge cleans it" (`syncOld` then `syncNew`; assert the result passes `cleanAgain` unchanged).

- [ ] **Step 2: Run** `node --test tests/micro-storage.test.js tests/micro-sync.test.js tests/micro-oldclient.test.js`. Expected: the new storage and sync tests FAIL (the malformed `again` survives; the union is one side only).

- [ ] **Step 3: Implement.** `cleanLessonParts`: handle `parts` as today and `again` the same way (`cleanAgain` result, or the key removed when it is `null`); return the same object when the record has neither key. `mergeLesson`: after the `parts` block, `const ag = mergeAgain(a.again, b.again); if (ag) out.again = ag; else delete out.again;`.

- [ ] **Step 4: Run** the three files, then `npm test`. Expected: PASS, `# fail 0` (`tests/micro-oldclient.test.js` "v18 state loads the same under the new storage as under the old one" must still pass).

- [ ] **Step 5: Commit** `git add src/core/storage.js src/core/sync.js tests/micro-storage.test.js tests/micro-sync.test.js tests/micro-oldclient.test.js && git commit -m "Flashcards: again is cleaned on load and merged as a union"`

---

### Task 4: The card machine

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Create: `src/core/cards.js`
- Modify: `sw.js` (add `'src/core/cards.js'` to `SHELL`, next to `'src/core/scenes.js'`; do not touch `CACHE`)
- Test: `tests/cards.test.js` (new)

**Interfaces:**
- Consumes: `grade`, `kindOf`, `shuffled` from `src/core/questionkinds.js`; `CARD_XP`, `CARD_HALF` from `src/core/micro.js`.
- Produces:
  - `startCard(q) -> { id: string, tries: 0, done: false, revealed: false }`
  - `tryCard(card, q, value) -> { card, ok: boolean, grade }` (`grade` is `grade(q, value)`; a done card comes back unchanged with `ok: false`)
  - `revealCard(card) -> card` (`done: true, revealed: true`; a done card unchanged)
  - `cardXp(card) -> 0 | 1 | 2`
  - `cardFirstTry(card) -> boolean` (done, not revealed, `tries === 1`)
  - `canReveal(card, q) -> boolean` (not done, kind is one of `all`, `order`, `match`, `gap`, `num`, and `tries >= 2`)
  - `againOrder(items, lessonOrder, id) -> string[]`: `shuffled(items, \`again${k}|${id}\`)` for the first `k` in 1, 2, 3 whose result differs from `lessonOrder`, else the `k = 3` result; a list of one item is returned as it is.

- [ ] **Step 1: Write the failing tests** in `tests/cards.test.js`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startCard, tryCard, revealCard, cardXp, cardFirstTry, canReveal, againOrder } from '../src/core/cards.js';
import { shuffled } from '../src/core/questionkinds.js';

const mc = { id: 'eng.a.b#r0', q: 'Q', options: ['a', 'b', 'c', 'd'], answer: 'a', why: 'w' };
const all = { id: 'eng.a.b#r1', q: 'Q', kind: 'all', options: ['a', 'b', 'c'], answers: ['a', 'b'], why: 'w' };

test('right on the first try: 2 XP, first try', () => {
  const r = tryCard(startCard(mc), mc, 'a');
  assert.equal(r.ok, true); assert.equal(cardXp(r.card), 2); assert.equal(cardFirstTry(r.card), true); assert.equal(r.card.tries, 1);
});
test('wrong then right: 1 XP, not first try, tries 2', () => {
  let c = tryCard(startCard(mc), mc, 'b'); assert.equal(c.ok, false); assert.equal(cardXp(c.card), 0);
  c = tryCard(c.card, mc, 'a');
  assert.equal(cardXp(c.card), 1); assert.equal(cardFirstTry(c.card), false); assert.equal(c.card.tries, 2);
});
test('a done card takes no more tries', () => {
  const done = tryCard(startCard(mc), mc, 'a').card;
  const again = tryCard(done, mc, 'b');
  assert.equal(again.card, done); assert.equal(again.ok, false);
});
test('reveal: only for check kinds after two wrong checks; a revealed card is worth 0', () => {
  let c = startCard(all);
  assert.equal(canReveal(c, all), false);
  c = tryCard(c, all, ['a']).card; assert.equal(canReveal(c, all), false);
  c = tryCard(c, all, ['c']).card; assert.equal(canReveal(c, all), true);
  assert.equal(canReveal(tryCard(tryCard(startCard(mc), mc, 'b').card, mc, 'c').card, mc), false, 'a single choice always ends by itself');
  const r = revealCard(c);
  assert.equal(r.done, true); assert.equal(cardXp(r), 0); assert.equal(cardFirstTry(r), false);
});
test('againOrder differs from the lesson order and is stable', () => {
  const items = ['a', 'b', 'c', 'd'];
  const lesson = shuffled(items, 'eng.a.b#r2');
  const o = againOrder(items, lesson, 'eng.a.b#r2');
  assert.notDeepEqual(o, lesson); assert.deepEqual([...o].sort(), items);
  assert.deepEqual(againOrder(items, lesson, 'eng.a.b#r2'), o);
  assert.deepEqual(againOrder(['only'], ['only'], 'x'), ['only']);
});
```

- [ ] **Step 2: Run** `node --test tests/cards.test.js`. Expected: FAIL, module not found.
- [ ] **Step 3: Implement** `src/core/cards.js` (pure, no DOM, immutable updates) and add it to `SHELL`.
- [ ] **Step 4: Run** `node --test tests/cards.test.js tests/sw.test.js tests/swshell.test.js`. Expected: PASS.
- [ ] **Step 5: Commit** `git add src/core/cards.js sw.js tests/cards.test.js && git commit -m "Flashcards: the card machine"`

---

### Task 5: XP per card, the top-up and the series list

**Model:** sonnet. **Review:** opus (XP, progress record, shared `applyPart`).

**Files:**
- Modify: `src/core/course.js`
- Test: `tests/course.test.js`, `tests/micro.test.js` (existing `applyPart` tests stay green untouched)

**Interfaces:**
- Consumes: `CARD_XP`, `CARD_HALF`, `AGAIN_CAP`, `AGAIN_ID`, `cleanAgain`, `pendingAgain` (Task 2); `countPart`, `withSubject`, `goalJustReached`, `partQuiz` (in the file).
- Produces:
  - `applyPart(state, { subject, lessonId, partId, partIds, firstTry, sure, lang, cards }, today, now)`; `cards?: [{ id: string, xp: number }]`. Return shape unchanged.
  - `applyTopUp(state, { subject, lessonId, qid, ok }, today, now) -> { state, xp: 0 | 1, goalReached: boolean }`
  - `lessonCards(lesson, { earlier = [], guesses = [] } = {}) -> question[]`: `partQuiz(lesson, i, { earlier, guesses })` for every part in order, then for each pre question `k` whose id `${lesson.id}#p${k}` is not yet in the list: `{ ...lesson.pre[k], id }` (no `guess` key).
  - `seriesOf(rec, questions) -> question[]`: the members of `questions` whose id is in `pendingAgain(rec)`, in the order of `questions`.

- [ ] **Step 1: Write the failing tests** in `tests/course.test.js` (reuse the file's state builders; `L = 'eng.sample.grid'`, `IDS = ['push', 'kwh', 'phases', 'peak']`, `recOf = (s) => s.courses.eng.lessons[L]`):

```js
const part = (state, partId, cards, extra = {}) => applyPart(state, { subject: 'eng', lessonId: L, partId, partIds: IDS, firstTry: {}, sure: {}, lang: 'nl', cards, ...extra }, '2026-12-21', 1000);

test('applyPart with cards: XP is the sum of the cards, the misses go to again.q in order', () => {
  const r = part(defaultState(), 'push', [{ id: `${L}#r0`, xp: 2 }, { id: `${L}#c0`, xp: 1 }]);
  assert.equal(r.xp, 3); assert.equal(r.partXp, 3); assert.equal(r.state.xp, 3);
  assert.deepEqual(recOf(r.state).again, { q: [`${L}#c0`], got: [], lost: [] });
  const clean = part(defaultState(), 'push', [{ id: `${L}#r0`, xp: 2 }]);
  assert.ok(!('again' in recOf(clean.state)), 'no misses, no field');
});
test('applyPart with cards: a second run of the part and a passed lesson give 0 and leave again alone', () => {
  const once = part(defaultState(), 'push', [{ id: `${L}#r0`, xp: 1 }]).state;
  const twice = part(once, 'push', [{ id: `${L}#r0`, xp: 0 }, { id: `${L}#c0`, xp: 0 }]);
  assert.equal(twice.xp, 0); assert.deepEqual(recOf(twice.state).again, recOf(once).again);
  let s = defaultState();
  for (const id of IDS) s = part(s, id, [{ id: `${L}#r0`, xp: 2 }]).state;
  assert.ok(recOf(s).passed);
  const replay = part(s, 'kwh', [{ id: `${L}#r1`, xp: 0 }]);
  assert.equal(replay.xp, 0); assert.ok(!('again' in recOf(replay.state)));
});
test('applyPart with cards: the bonus is still 5 on the last part; hostile card values are clamped', () => {
  let s = defaultState(); let last;
  for (const id of IDS) { last = part(s, id, [{ id: `${L}#r0`, xp: 2 }]); s = last.state; }
  assert.equal(last.bonusXp, 5); assert.equal(last.xp, 7);
  const odd = part(defaultState(), 'push', [{ id: `${L}#r0`, xp: 99 }, { id: '<b>', xp: -5 }, { id: `${L}#c0`, xp: 1.5 }, null]);
  assert.equal(odd.xp, 3, 'each card is worth 0, 1 or 2: 2 + 0 + 1');
  assert.deepEqual(recOf(odd.state).again, { q: [`${L}#c0`], got: [], lost: [] }, 'an id that is not a card id is never stored');
});
test('applyPart without cards is today: partXp, no again', () => {
  const r = part(defaultState(), 'push', undefined);
  assert.equal(r.xp, 4); assert.ok(!('again' in recOf(r.state)));
});
test('applyTopUp: pending and right gives +1 once; wrong gives 0; settled, unknown or not passed changes nothing', () => {
  let s = defaultState();
  for (const id of IDS) s = part(s, id, id === 'push' ? [{ id: `${L}#r0`, xp: 1 }, { id: `${L}#c0`, xp: 0 }] : [{ id: `${L}#r1`, xp: 2 }]).state;
  const up = (st, qid, ok) => applyTopUp(st, { subject: 'eng', lessonId: L, qid, ok }, '2026-12-21', 2000);
  const a = up(s, `${L}#r0`, true);
  assert.equal(a.xp, 1); assert.equal(a.state.xp, s.xp + 1); assert.deepEqual(recOf(a.state).again.got, [`${L}#r0`]);
  const again = up(a.state, `${L}#r0`, true);
  assert.equal(again.xp, 0); assert.equal(again.state, a.state, 'the same state object: nothing to save');
  const b = up(a.state, `${L}#c0`, false);
  assert.equal(b.xp, 0); assert.deepEqual(recOf(b.state).again.lost, [`${L}#c0`]); assert.equal(b.state.xp, a.state.xp);
  assert.equal(up(s, `${L}#r4`, true).state, s, 'not in q');
  const open = part(defaultState(), 'push', [{ id: `${L}#r0`, xp: 1 }]).state;
  assert.equal(up(open, `${L}#r0`, true).state, open, 'the lesson is not passed yet');
});
test('lessonCards and seriesOf: lesson order, unknown ids ignored, the guess back as a plain card', () => {
  const lesson = sampleLesson('nl');
  const cards = lessonCards(lesson, {});
  assert.deepEqual(cards.map((q) => q.id), ['r0', 'c0', 'r1', 'r4', 'r2', 'c1', 'r3', 'p0'].map((x) => `${L}#${x}`));
  assert.ok(!('guess' in cards.at(-1)));
  const rec = { passed: 1, again: { q: [`${L}#p0`, `${L}#r1`, `${L}#r9`, `${L}#c0`], got: [`${L}#c0`], lost: [] } };
  assert.deepEqual(seriesOf(rec, cards).map((q) => q.id), [`${L}#r1`, `${L}#p0`]);
  assert.deepEqual(seriesOf({ again: { q: [`${L}#r9`], got: [], lost: [] } }, cards), [], 'content changed: nothing valid is pending');
  assert.deepEqual(seriesOf(null, cards), []);
});
```

(`sampleLesson` from `./fixtures/micro-sample.js`; `partXp(4, 0)` is 4.)

- [ ] **Step 2: Run** `node --test tests/course.test.js`. Expected: the new tests FAIL (`applyTopUp is not a function`, XP 4 instead of 3).

- [ ] **Step 3: Implement.**
  - `applyPart`: when `Array.isArray(cards)`, `first = !before.passed && !old`; each card counts `Number.isFinite(xp) ? Math.max(0, Math.min(CARD_XP, Math.floor(xp))) : 0` (so 99 counts 2, 1.5 counts 1, -5 and a string count 0); an entry that is not an object is skipped; `gained = first ? sum : 0`; when `first`, append to `rec.again.q` every card id with a counted value below `CARD_XP` and `AGAIN_ID.test(id)`, then pass the field through `cleanAgain` (a `null` result means no key). When `cards` is not an array the function body is exactly today's. A replay or a second run never touches `again`.
  - `applyTopUp`: returns `{ state, xp: 0, goalReached: false }` with the **same state object** unless the record is `passed` and `qid` is in `pendingAgain(rec)`. With `ok`: `countPart(state, today, CARD_HALF)` and `qid` appended to `got`; without: `qid` appended to `lost`, no XP. Write the field back through `cleanAgain`.
  - `lessonCards`, `seriesOf` as in Interfaces.
  - Nothing here knows about question kinds: a `gap` or `num` card is stored, topped up and listed like any other (D11). The test above pins it with `#c1` (the sample's gap question) in `lessonCards`.

- [ ] **Step 4: Run** `node --test tests/course.test.js tests/micro.test.js`, then `npm test`. Expected: PASS, `# fail 0`.

- [ ] **Step 5: Commit** `git add src/core/course.js tests/course.test.js && git commit -m "Flashcards: XP per card, the top-up and the series list"`

---

### Task 6: The `again` card and the pager's `skip`

**Model:** sonnet. **Review:** opus (the pager is shared by every reel gesture).

**Files:**
- Modify: `src/core/reel.js`, `src/ui/reelpager.js`, `src/ui/lessontrail.js` (`trailModel`'s `cards` count only), `src/ui/lesson.js` (the three lines named in Step 3)
- Test: `tests/reel.test.js`, `tests/reelpager.test.js`, `tests/lessontrail.test.js`

**Interfaces:**
- Produces:
  - `reelCards(lesson, opts)`: a lesson with at least one part gets `{ kind: 'again', part: null }` right before `{ kind: 'done', part: null }`. A lesson without parts gets none.
  - `gated(card)` is also true for `kind === 'again'`.
  - `trailModel(...)`: every stop's `cards` is the number of cards a learner counts, `cards.filter((c) => c.kind !== 'again').length`. The stop indexes `card` and `start` stay raw reel indexes (the `again` card sits after every part's cards, so they do not move).
  - `reelPager(app, { onLeave, onEnter, beforeNext, axis, skip })`: `skip(i) -> boolean`. `next()`, `prev()` and every gesture, key and wheel step pass over a card for which `skip(i)` is true (repeatedly), and do nothing when no card is left in that direction. `go(i)` is not affected. The lock check stays on the card being left.

- [ ] **Step 1: Write the failing tests.**

`tests/reel.test.js`: change "reelCards follows the lesson…" so the expected kinds end in `'again', 'done'`; change "gated: …" to include `again`; add:

```js
test('the again card sits right before done; a lesson without parts has none', () => {
  const kinds = reelCards(sampleLesson('nl')).map((c) => c.kind);
  assert.deepEqual(kinds.slice(-2), ['again', 'done']);
  assert.equal(kinds.filter((k) => k === 'again').length, 1);
  assert.ok(!reelCards({ id: 'x', teach: ['a'] }).some((c) => c.kind === 'again'));
  assert.equal(gated({ kind: 'again', part: null }), true);
});
```

`tests/lessontrail.test.js`: in `'trailModel: parts 1 and 2 done gives…'` change the last assertion to `assert.equal(m.stops[2].cards, cards.filter((c) => c.kind !== 'again').length);` and add `assert.equal(m.stops[2].cards, cards.length - 1, 'the again card is not counted in "kaart k van n"');`.

`tests/reelpager.test.js` (the file's `makeX(opts)` builds three cards; for these tests add a fourth with `pager.add(h('section', { class: 'card' }, 'card 3'))`, and use the file's `drag` and `key` helpers; `let skipOn = true; makeX({ skip: (i) => skipOn && i === 2 })`):

```js
test('skip: next, a key and a swipe pass over a skipped card in both directions; go() does not', () => {
  // from 1: next() -> 3; ArrowLeft -> 1; a 60 px left swipe -> 3; a 60 px right swipe -> 1; go(2) -> 2
});
test('skip: with the last card skipped, forward from the one before it stays put and calls no onLeave', () => {});
test('skip: a locked card still blocks before skip is looked at', () => {});
test('skip turned off again: the card is reachable', () => {});
```

Write each as real assertions on `pager.index()` and on the recorded `onLeave` / `onEnter` calls.

- [ ] **Step 2: Run** `node --test tests/reel.test.js tests/reelpager.test.js`. Expected: FAIL.

- [ ] **Step 3: Implement.** `reel.js` and `reelpager.js` as in Interfaces. `lessontrail.js`: the one `cards` expression in `trailModel` (both places that set `cards: cards.length`), so the trail keeps reading "kaart 6 van 16" and not "van 17" for a card most learners never see. No test asserts a literal card total; `tests/lessonreel.test.js` derives its counts from `reelCards(...)` and needs no change. In `src/ui/lesson.js`, three lines, so the new card is inert until Task 17 gives it content:
  - in `build(i)`, before the final `else` (the `done` branch): `else if (c.kind === 'again') { el.classList.add('again-card'); }`;
  - pass `skip: (i) => cards[i].kind === 'again'` to `reelPager` (Task 17 replaces this predicate);
  - in `partAnswered`, the strip condition `cards[i + 1].kind !== 'done'` becomes `cards[i + 1].kind !== 'done' && cards[i + 1].kind !== 'again'`: the last question card is now followed by the `again` card, and what the last micro lesson earned belongs on the done card as today, not on a strip.

- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.

- [ ] **Step 5: Commit** `git add src/core/reel.js src/ui/reelpager.js src/ui/lessontrail.js src/ui/lesson.js tests/ && git commit -m "Flashcards: the again card and the pager's skip"`

---

### Task 7: The `/* Deck flashcard */` CSS block

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Modify: `styles.css` (new block directly **after** the `/* Deck question */` block and before `/* Deck trail */`; Task 13 removes the old block)
- Test: `tests/flashcardcss.test.js` (new)

**Interfaces:**
- Produces these class names, used by Tasks 8 to 17: `.fc`, `.fc-face`, `.fc-out`, `.fc-in`, `.fc-fade`, `.fc-buzz`, `.fc-count`, `.fc-xp`, `.fc-head`, `.fc-title`, `.fc-rule`, `.fc-q`, `.fc-answer`, `.fc-label`, `.fc-why`, `.fc-note`, `.fc-intro`, `.fc-wrong`, `.fc-wrong-label`, `.fc-wrong-part`, `.fc-right`, `.fc-reveal`, `.fc-petrol`, `textarea.fc-grow`, `.fc-turn`, `.fc-live`, `.fc-wrote`, `.fc-guess`, `.fc-open`, `.fc-open-back` (the last five need no rule of their own unless the mock gives one).

- [ ] **Step 1: Write the failing test** `tests/flashcardcss.test.js`:

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const at = css.indexOf('/* Deck flashcard */');
const flair = css.indexOf('/* ---- v16 flair');
const next = css.indexOf('/* Deck ', at + 1);
const block = css.slice(at, next > 0 && next < flair ? next : flair);
const rule = (sel) => { const m = block.match(new RegExp(`\\n${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{([^}]*)\\}`)); assert.ok(m, `rule ${sel}`); return m[1]; };

test('the block sits before the pager block and the flair marker', () => {
  assert.ok(at > 0 && at < css.indexOf('/* Deck pager */') && at < flair);
});
test('keyframes are deck-fc-* or deck-buzz; one easing; nothing loops or holds', () => {
  const names = [...block.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
  assert.deepEqual(names.sort(), ['deck-buzz', 'deck-fc-fade', 'deck-fc-in', 'deck-fc-out', 'deck-fc-xp']);
  for (const m of block.matchAll(/cubic-bezier\([^)]*\)/g)) assert.equal(m[0], 'cubic-bezier(.2,.8,.2,1)');
  assert.doesNotMatch(block, /infinite|\b(forwards|both)\b|#[0-9a-f]{3,6}\b|gradient\(/i);
  assert.doesNotMatch(block, /border-radius:[^;]*\b\d+px/, 'radii come from tokens');
  assert.doesNotMatch(css.slice(flair), /fc-|deck-buzz/, 'nothing of the flashcard lives after the flair marker');
});
test('classes rest at their end state', () => {
  assert.match(rule('.fc-face.fc-out'), /transform: rotateY\(90deg\)/);
  assert.doesNotMatch(rule('.fc-face.fc-in'), /transform:/);
  assert.match(rule('.fc'), /perspective: 1200px/);
  assert.match(rule('.fc-buzz'), /animation: deck-buzz 260ms/);
});
test('reduced motion: the only exception to the global kill is the fade', () => {
  const m = block.match(/@media \(prefers-reduced-motion: reduce\) \{([\s\S]*?)\n\}/);
  assert.ok(m);
  assert.match(m[1], /\.fc \.fc-face\.fc-fade \{ animation: deck-fc-fade 150ms cubic-bezier\(\.2,\.8,\.2,1\) !important; \}/);
  assert.equal((m[1].match(/animation:/g) || []).length, 1);
});
test('a wrong option is outlined, not re-padded; the textarea fills the card and grows down', () => {
  assert.match(rule('.opt.fc-wrong'), /outline: 2px solid var\(--bad\)/);
  assert.doesNotMatch(rule('.opt.fc-wrong'), /padding/);
  const ta = rule('textarea.fc-grow');
  for (const d of ['width: 100%', 'max-width: 100%', 'min-width: 0', 'box-sizing: border-box', 'resize: none', 'field-sizing: content']) assert.ok(ta.includes(d), d);
  assert.doesNotMatch(ta, /max-height/);
});
test('a locked wrong option that has keyboard focus still shows the focus ring (WCAG 2.4.7)', () => {
  const f = rule('.opt.fc-wrong:focus-visible, .fc-wrong-part:focus-visible');
  assert.match(f, /outline: 2px solid var\(--accent\)/);
  assert.match(f, /outline-offset: 2px/);
  assert.match(f, /box-shadow: inset 0 0 0 2px var\(--bad\)/);
  assert.ok(block.indexOf('.opt.fc-wrong:focus-visible') > block.indexOf('\n.opt.fc-wrong {'), 'after the plain rule, so it wins');
});
```

- [ ] **Step 2: Run** `node --test tests/flashcardcss.test.js`. Expected: FAIL (`at` is -1).

- [ ] **Step 3: Add the block.** Start from the mock's `<style>` (the rules under "Deck flashcard motion" and `.opt.fc-wrong`, `.opt.fc-right`, `.chip`, `.head`, `.rule`, `.clamp`, `.answer`, `.label`, `.why`, `.back-line`, `textarea.fc-grow`), renamed to the class names above, with these fixed values:

```css
/* Deck flashcard */
@keyframes deck-buzz { 0% { transform: translateX(0); } 20% { transform: translateX(-6px); } 45% { transform: translateX(5px); } 65% { transform: translateX(-3px); } 85% { transform: translateX(2px); } 100% { transform: translateX(0); } }
@keyframes deck-fc-out { from { transform: rotateY(0); } }
@keyframes deck-fc-in { from { transform: rotateY(-90deg); } }
@keyframes deck-fc-xp { from { transform: translateY(8px); opacity: 0; } }
@keyframes deck-fc-fade { from { opacity: 0; } }
.fc { perspective: 1200px; display: flex; flex-direction: column; }
.fc-buzz { animation: deck-buzz 260ms cubic-bezier(.2,.8,.2,1); }
.fc-face { display: flex; flex-direction: column; gap: 8px; transform-origin: 50% 50%; }
.fc-face.fc-out { transform: rotateY(90deg); animation: deck-fc-out 225ms cubic-bezier(.2,.8,.2,1); }
.fc-face.fc-in { animation: deck-fc-in 225ms cubic-bezier(.2,.8,.2,1); }
.fc-xp { animation: deck-fc-xp 260ms cubic-bezier(.2,.8,.2,1); }
.opt.fc-wrong { outline: 2px solid var(--bad); outline-offset: -2px; color: var(--muted); cursor: default; }
.fc-wrong-part { outline: 2px solid var(--bad); outline-offset: -2px; }
.opt.fc-wrong:focus-visible, .fc-wrong-part:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; box-shadow: inset 0 0 0 2px var(--bad); }
.opt.fc-right { border-color: var(--good); background: color-mix(in srgb, var(--good) 12%, var(--card)); }
.reel-card.fc-petrol { border-color: var(--accent); }
textarea.fc-grow { width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box; resize: none; field-sizing: content; min-height: calc(2lh + 24px); }
@media (prefers-reduced-motion: reduce) {
  .fc .fc-face.fc-fade { animation: deck-fc-fade 150ms cubic-bezier(.2,.8,.2,1) !important; }
}
```

The remaining rules (count row with the chip on the right, head with a 72 px Ken, the hairline rule, the two-line clamp on `.fc-q`, labels 12 px muted, `.fc-wrong-label` 12 px weight 600 in `--bad` with a 12 px icon, `.fc-note` 14 px muted with a 16 px icon, `.fc-turn` full width 48 px) follow the mock, with tokens for every size and colour. `.opt` transitions use `var(--motion-fast)`. Why the focus rule: the global `:focus-visible { outline: 2px solid var(--accent) }` (styles.css line 130) is weaker than `.opt.fc-wrong`, and focus stays on the locked option by design, so without it a keyboard user sees no focus. The brick moves to an inset shadow while the option has focus; `.opt` has no box-shadow of its own.

- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0` (watch `tests/typespacing.test.js`, `tests/brand.test.js`, `tests/quizinline.test.js` "Deck question CSS block…", `tests/reelpager.test.js` "the Deck pager CSS block…").

- [ ] **Step 5: Commit** `git add styles.css tests/flashcardcss.test.js && git commit -m "Flashcards: the Deck flashcard CSS block"`

---

### Task 8: Flashcard DOM helpers

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Create: `src/ui/flashcard.js`
- Modify: `sw.js` (`'src/ui/flashcard.js'` in `SHELL`)
- Test: `tests/flashcard.test.js` (new)

**Interfaces:**
- Consumes: `h` (`./dom.js`), `ico` (`./icons.js`), `guide` (`./guide.js`), `reducedMotion` (`./motion.js`), keys from Task 1.
- Produces:
  - `CONFIRM_MS = 150`, `FLIP_MS = 225`
  - `flipTo(host, back, { confirm = true, onShown = null } = {}) -> void`; `onShown({ focused: boolean })`, `focused` true when `flipTo` moved focus to the back's heading. `host` is the `.fc` element holding one `.fc-face`. Normal motion: after `CONFIRM_MS` (0 when `confirm` is false) the front gets `fc-out`; after `FLIP_MS` more, `host.replaceChildren(back)`, `back` gets `fc-in`, the nearest `.reel-card` (if any) gets `scrollTop = 0`, focus moves, `onShown({ focused })` runs. Reduced motion (read now): the swap, `fc-fade`, focus and `onShown({ focused })` happen synchronously and no timer is set. Focus: "was inside" is decided at call time by walking `parentNode` from `document.activeElement` up to `host` (no `host.contains`: the fake DOM has none); when it was inside, focus `back.querySelector('.fc-title')` with `{ preventScroll: true }` (one class selector, no comma list). Timers are `unref`'d where that exists.
  - `buzz(el) -> void`: restarts the class `fc-buzz` (remove, read `offsetWidth`, add); under reduced motion it only removes it.
  - `selectAll(input) -> void`: `if (input && typeof input.select === 'function') input.select();` (Tasks 9 and 11 use it; the fake DOM has no `select`).
  - `markWrongOption(t, btn) -> void`: adds `fc-wrong`, sets `aria-disabled="true"`, appends `span.fc-wrong-label` (the `x` icon and `t('fcWrong')`). Calling it twice adds one label.
  - `backFace(app, { result, count = '', chip = '', heading, question = '', answer = null, why = '', note = '', ken = true }) -> HTMLElement`. `result` is `'first' | 'retry' | 'revealed'`. Root: `div.fc-face.fc-back` with `role="group"`, `data-result`, `aria-labelledby` = the heading's id (ids `fc-title-<n>` from a module counter). Children in order: `p.fc-count` (`span` with `count`, and `span.fc-xp` with `chip` when not empty); `div.fc-head` (Ken: `guide(app.state, { mood: result === 'first' ? 'cheer' : 'idle', size: 72 })`, omitted when `ken` is false or the guide is off; `h3.fc-title[tabindex=-1]` with `heading`); `hr.fc-rule`; `p.fc-q.muted.small` when `question`; `div.fc-answer` holding the `answer` node when given; `p.fc-label` `t('fcWhy')` and `p.fc-why` when `why`; `p.fc-note.muted.small` (the `repeat` icon and `note`) when `note`.
  - `autoGrow(textarea) -> void`: when `typeof CSS === 'undefined' || typeof CSS.supports !== 'function' || !CSS.supports('field-sizing', 'content')`, on `input` set `style.height = 'auto'` then `scrollHeight + 2 + 'px'`. In both cases, on `focus` and `input` call `textarea.scrollIntoView({ block: 'nearest' })` when that function exists.

- [ ] **Step 1: Write the failing tests** in `tests/flashcard.test.js`. Setup: copy the setup at the top of `tests/quizinline.test.js` (its imports, `installFakeDom()`, `tNl`, `fakeApp`), then `const app = fakeApp;` (that file's factory is called `fakeApp`, there is no `app()`), `const { h } = await import('../src/ui/dom.js');`, the new names from `../src/ui/flashcard.js`, `setReduce` copied from the top of `tests/levelup.test.js`, and `sleep = (ms) => new Promise((r) => setTimeout(r, ms))`:

```js
test('flipTo, normal motion: the front turns out, then the back replaces it and turns in', async () => {
  setReduce(false);
  const front = h('div', { class: 'fc-face' }); const back = h('div', { class: 'fc-face' }, h('h3', { class: 'fc-title', tabindex: '-1' }, 'Goed'));
  const host = h('div', { class: 'fc' }, front); let shown = 0;
  flipTo(host, back, { onShown: () => { shown += 1; } });
  assert.equal(host.children[0], front); assert.equal(shown, 0);
  await sleep(CONFIRM_MS + FLIP_MS + 40);
  assert.equal(host.children.length, 1); assert.equal(host.children[0], back);
  assert.ok(back.classList.contains('fc-in')); assert.equal(shown, 1);
});
test('flipTo, reduced motion: the back is there at once with the fade, and no timer was set', () => {
  setReduce(true);
  const real = globalThis.setTimeout; let timers = 0; globalThis.setTimeout = (...a) => { timers += 1; return real(...a); };
  try {
    const host = h('div', { class: 'fc' }, h('div', { class: 'fc-face' })); const back = h('div', { class: 'fc-face' });
    let shown = 0; flipTo(host, back, { onShown: () => { shown += 1; } });
    assert.equal(host.children[0], back); assert.ok(back.classList.contains('fc-fade')); assert.ok(!back.classList.contains('fc-in'));
    assert.equal(shown, 1); assert.equal(timers, 0);
  } finally { globalThis.setTimeout = real; setReduce(false); }
});
test('flipTo moves focus to the heading only when focus was inside the card', () => {
  setReduce(true);
  const mk = () => { const f = h('button', {}, 'a'); const host = h('div', { class: 'fc' }, h('div', { class: 'fc-face' }, f)); const title = h('h3', { class: 'fc-title', tabindex: '-1' }, 'Goed'); let n = 0; title.focus = () => { n += 1; }; return { f, host, back: h('div', { class: 'fc-face' }, title), n: () => n }; };
  let got = null;
  const a = mk(); document.activeElement = a.f; flipTo(a.host, a.back, { onShown: (x) => { got = x; } }); assert.equal(a.n(), 1); assert.deepEqual(got, { focused: true });
  const b = mk(); document.activeElement = null; flipTo(b.host, b.back, { onShown: (x) => { got = x; } }); assert.equal(b.n(), 0, 'a touch: focus is not moved'); assert.deepEqual(got, { focused: false });
  document.activeElement = null; setReduce(false);
});
test('autoGrow and selectAll do not throw where CSS.supports, scrollIntoView and select are missing', () => {
  const ta = h('textarea', {}); autoGrow(ta); ta.dispatch('input'); ta.dispatch('focus');
  selectAll(h('input', {})); selectAll(null);
  let n = 0; selectAll({ select() { n += 1; } }); assert.equal(n, 1);
});
test('buzz adds the class under normal motion and never under reduced motion', () => {
  const el = h('div', {});
  setReduce(false); buzz(el); assert.ok(el.classList.contains('fc-buzz'));
  setReduce(true); buzz(el); assert.ok(!el.classList.contains('fc-buzz')); setReduce(false);
});
test('markWrongOption: class, aria-disabled, one visible label', () => {
  const b = h('button', { class: 'opt' }, 'fout');
  markWrongOption(tNl, b); markWrongOption(tNl, b);
  assert.ok(b.classList.contains('fc-wrong')); assert.equal(b.getAttribute('aria-disabled'), 'true'); assert.ok(!b.disabled);
  assert.equal(b.querySelectorAll('.fc-wrong-label').length, 1); assert.match(b.textContent, /Niet goed/);
});
test('backFace: a labelled group; Ken cheers on a first try, sits on a retry, is gone with the guide off; strings are text', () => {
  const first = backFace(app(), { result: 'first', count: 'Vraag 1 van 2', chip: '+2 XP', heading: 'Goed', question: 'Q?', answer: h('p', {}, 'A'), why: '<b>why</b>' });
  assert.equal(first.getAttribute('role'), 'group');
  assert.equal(first.getAttribute('aria-labelledby'), first.querySelector('.fc-title').getAttribute('id'));
  assert.match(first.querySelector('img.guide').getAttribute('src'), /cheer/);
  assert.equal(first.querySelector('.fc-xp').textContent, '+2 XP');
  assert.equal(first.querySelector('.fc-why').textContent, '<b>why</b>'); assert.equal(first.querySelector('.fc-why b'), null);
  const retry = backFace(app(), { result: 'retry', heading: 'Goed, in poging 2', note: 'komt terug' });
  assert.match(retry.querySelector('img.guide').getAttribute('src'), /sit/);
  assert.equal(retry.querySelector('.fc-xp'), null); assert.match(retry.querySelector('.fc-note').textContent, /komt terug/);
  const off = app(); off.state.settings.guide = false;
  assert.equal(backFace(off, { result: 'first', heading: 'Goed' }).querySelector('img.guide'), null);
});
```

- [ ] **Step 2: Run** `node --test tests/flashcard.test.js`. Expected: FAIL, module not found.
- [ ] **Step 3: Implement** `src/ui/flashcard.js`; add it to `SHELL`.
- [ ] **Step 4: Run** `node --test tests/flashcard.test.js tests/sw.test.js`. Expected: PASS.
- [ ] **Step 5: Commit** `git add src/ui/flashcard.js sw.js tests/flashcard.test.js && git commit -m "Flashcards: flip, buzz and the back face"`

---

### Task 9: Question kinds: mark the wrong parts, take a shuffle

**Model:** sonnet. **Review:** opus (shared with due sessions and tests).

**Files:**
- Modify: `src/ui/quizkinds.js`
- Test: `tests/quizkinds.test.js` (new: no test file imports `kindBody` today, and `tests/selectallorder.test.js` is the content lint for option order, not a place for these). Setup: `installFakeDom()`, then `kindBody` from `../src/ui/quizkinds.js` and `grade` from `../src/core/questionkinds.js` (dynamic imports after the install, as `tests/quizinline.test.js` does), `t = translator('nl')`, questions from `sampleLesson('nl')` in `./fixtures/micro-sample.js` (`recall[1]` all, `recall[2]` order, `recall[3]` match, `practice[1]` gap with a word bank, and a copy of it without `choices` for the typed gap), each given an `id`

**Interfaces:**
- Produces: `kindBody(kind, q, { t, prev, submit, shuffle })` returns `{ el, applyHint(hint), markWrong(grade) }`.
  - `shuffle?: (items: string[], seed: string) => string[]` replaces `shuffled` for the order pool and the match right column. Not given: as today.
  - `markWrong(g)` (`g` from `grade(q, value)`) puts the class `fc-wrong-part` on the wrong parts and nothing is locked: `all`: the ticked options that are not in `q.answers` (never the missed ones); `gap`: the input or the slot, and the input's text selected through `selectAll(input)` (Task 8; `quizkinds.js` may carry its own two-line copy instead of importing from `flashcard.js`, but never a bare `input.select()`); `order`: the filled slots at `g.wrongAt`; `match`: the left items in `g.wrongLeft`. The marks go on the learner's next change to that body (order and match redraw, so keep the wrong set in the body's state and clear it on a tap).
  - With no call to `markWrong` and no `shuffle`, every body's DOM and behaviour is byte-for-byte today's.

- [ ] **Step 1: Write the failing tests**: one per kind, each: build the body, give a wrong answer through its buttons, call `body.markWrong(grade(q, value))`, assert which elements carry `fc-wrong-part` (and that a right part does not), make one more change, assert the marks are gone and no element is `disabled` because of the mark. One test that `shuffle: (items) => [...items].reverse()` decides the order pool and the match right column. One test that `kindBody('all', q, { t, submit })` without the new options still returns `applyHint` and renders as before (compare `el.textContent` and the button count with a second body).
- [ ] **Step 2: Run** `node --test tests/quizkinds.test.js`. Expected: FAIL, `markWrong is not a function`.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0` (`tests/questionkinds.test.js`, `tests/practicetest.test.js`, `tests/quizonepass.test.js` untouched and green).
- [ ] **Step 5: Commit** `git add src/ui/quizkinds.js tests/quizkinds.test.js && git commit -m "Question kinds: mark wrong parts, take a shuffle"`

---

### Task 10: `renderFlashQuiz`, choice questions

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Create: `src/ui/flashquiz.js`
- Modify: `src/ui/quiz.js` (export four names, no behaviour change), `sw.js` (`'src/ui/flashquiz.js'` in `SHELL`)
- Test: `tests/flashquiz.test.js` (new)

**Interfaces:**
- Consumes: `startCard`, `tryCard`, `cardXp`, `cardFirstTry` (Task 4); `flipTo`, `buzz`, `markWrongOption`, `backFace` (Task 8); `questionHint` (`../core/hint.js`); `kindOf` (`../core/questionkinds.js`).
- Produces in `src/ui/quiz.js`: `export function answerNode(q)`, `export function guessSteps(t, q, value)` (today's inner function with `t` as a parameter; the non-inline caller passes its `t`), `export function hintLines(t, hint)`, and `export const KIND_LABEL` (the table that is there today, so `p.quiz-kind` reads `t(KIND_LABEL[kind])` from one place in both renderers).
- Produces:

```js
// src/ui/flashquiz.js
export function renderFlashQuiz(app, {
  questions,               // the cards, in the order asked
  termsOf = () => [],      // (q) => terms, for the hint
  stakeOf = () => 'earn',  // (q) => 'earn' | 'topup' | 'none'
  comesBack = false,       // a retry or revealed back of an 'earn' card says the card comes back
  series = false,          // the again card: header againHead, intro, options in againOrder
  intro = '',              // series: a line above the first front only
  onCard = null,           // ({ q, card, xp, firstTry }) once per card, when it is done
  onFace = null,           // ({ face: 'front' | 'back', first: boolean, index, last: boolean }); first = right on the first try (false on a front)
  onDone,                  // ({ firstTry, sure, cards: [{ id, xp }] }) once, when the last card is done
}, box) // -> { next(): boolean }
```

  - `questions` empty: `onDone({ firstTry: {}, sure: {}, cards: [] })` is called at once, `box` stays empty and `next()` returns `false` (the validator forbids an empty part today; a future module must not strand a gated card).
  - DOM: `box` holds `div.fc` (one face at a time) and one `p.sr.fc-live[aria-live=polite]`. Front: `div.fc-face.fc-front.quiz-card` with, in order, `p.fc-count` (`t('fcCount', k, n)` only when `n >= 2`; in a series always `t('againHead', k, n)`), `p.fc-intro.muted.small` (series, first card), `p.quiz-q`, `p.quiz-kind.muted.small` (`t(KIND_LABEL[kind])`, for `best` here), the hint panel, `div.quiz-opts > button.opt`, and a quiet row with the hint button `.quiz-hint-btn`. Back: `backFace(...)`.
  - A wrong tap: `tryCard`, `markWrongOption`, `buzz(the .fc)`, live text `t('fcWrongLive')`. A tap on an `aria-disabled` or `.struck` option does nothing.
  - A right tap: `tryCard`; the option gets `fc-right`; **synchronously** `onCard`, then on the last card `onDone`; then `flipTo`. After the swap (`onShown({ focused })`): `onFace({ face: 'back', first, index, last })`, and the live region gets the heading plus the chip (`Goed. +2 XP`) **only when `focused` is false**; when focus went to the back's heading the screen reader reads the labelled group from there and the live region is set to `''`, so nothing is announced twice.
  - Back by stake and result: `earn` + first: heading `fcRight`, chip `xpChip(2)`. `earn` + retry: `fcRightTry(tries)`, chip `xpChip(1)`, note `fcComesBack` when `comesBack`. `none`: the same headings, no chip, no note. `topup` + first: `fcRight`, chip `againMore`. `topup` + retry: `fcRightTry(tries)`, no chip, note `againNone`. The back shows `question: q.q`, `answer: answerNode(q)`, `why: q.why`.
  - `next()`: a back is showing and a later card exists: draw that card's front (the `.fc` gets `card-rise` restarted), `onFace({ face: 'front' })`, return `true`. A flip is under way: return `true` and do nothing. Otherwise `false`.
  - Hint: one per card (`questionHint(q, termsOf(q))`, lines from `hintLines`); a `choice` hint strikes its option (`struck`, `disabled`, `aria-disabled`). A hinted card reports `sure[id] = false`; the hint does not change XP.
  - `firstTry[id] = cardFirstTry(card)`; `cards[k] = { id, xp: cardXp(card) }`.

- [ ] **Step 1: Write the failing tests** in `tests/flashquiz.test.js`. Setup as in `tests/quizinline.test.js` (`fakeApp`, `qs()`), with a helper that makes flips synchronous without touching the pager:

```js
const still = (fn) => { const mm = window.matchMedia; window.matchMedia = (q) => ({ matches: /reduce/.test(q) }); try { return fn(); } finally { window.matchMedia = mm; } };
const opt = (box, text) => [...box.querySelectorAll('.opt')].find((o) => o.textContent.startsWith(text));
const run = (over = {}) => { const box = document.createElement('div'); const seen = { cards: [], faces: [], done: [] }; const ctl = renderFlashQuiz(fakeApp(), { questions: qs(), onCard: (c) => seen.cards.push(c), onFace: (f) => seen.faces.push(f), onDone: (d) => seen.done.push(d), ...over }, box); return { box, ctl, seen }; };
```

Tests (each with the assertions named):

1. `'a wrong tap buzzes, outlines and locks that option; the others stay live'`: click `fout`; it has `fc-wrong`, `aria-disabled="true"`, the label; `.fc` has `fc-buzz`; `.fc-live` text is `Niet goed. Kies een ander antwoord.`; click it again: `seen.cards.length === 0`, still one label; no `.fc-back`.
2. `'right on the first try: the card flips to Goed with +2 XP and Ken cheering'`: `still(() => opt(box, 'juist').click())`; `box.querySelector('.fc-back').getAttribute('data-result') === 'first'` (never `.fc-back[data-result="first"]`: the fake DOM throws on it); `.fc-title` is `Goed`; `.fc-xp` is `+2 XP`; the why text; no `.opt` left; `seen.cards[0].xp === 2`; `seen.faces.at(-1)` deep-equals `{ face: 'back', first: true, index: 0, last: false }`; `.fc-live` is `Goed. +2 XP` (`document.activeElement` is `null` here, as after a touch).
2b. `'when focus moves to the back\'s heading the live region stays empty: no double announcement'`: `const b = opt(box, 'juist'); document.activeElement = b; still(() => b.click());` then `.fc-back` exists and `.fc-live` text is `''`; set `document.activeElement = null` at the end.
3. `'right after a wrong try: +1 XP, poging 2, and the comes-back line only when asked'`: with `comesBack: true` the note is `fcComesBack`; without it there is no `.fc-note`; `seen.cards[0].firstTry === false`.
4. `'next() brings the second front; onDone fires once, with firstTry, sure and the card XP'`: after card 1 `ctl.next() === true`, `.quiz-q` is `Vraag twee`, `.fc-count` is `Vraag 2 van 2`; on a front `ctl.next() === false`; after card 2 (wrong, then right) `seen.done` has one entry equal to `{ firstTry: { 'eng.fx.a#r0': true, 'eng.fx.b#r0': false }, sure: { 'eng.fx.a#r0': true, 'eng.fx.b#r0': true }, cards: [{ id: 'eng.fx.a#r0', xp: 2 }, { id: 'eng.fx.b#r0', xp: 1 }] }`; then `ctl.next() === false`.
5. `'the result is reported before the flip timers'` (Review Focus 1): normal motion, click the right option of a one-question quiz and assert in the same tick that `seen.cards.length === 1` and `seen.done.length === 1` while `.fc-back` is still absent.
6. `'taps during the flip are ignored'` (Review Focus 4): normal motion; click right, then at once click the right option again and a wrong one; `seen.cards.length === 1`; no `fc-wrong`; `ctl.next() === true` during the flip and the front is still the first question; after `await sleep(CONFIRM_MS + FLIP_MS + 40)` the back is there.
7. `'stake none: no chip and no note; stake topup: +1 XP erbij, or the no-extra line after a retry'`.
8. `'a single question shows no counter; a series always shows Herhaling and the intro on its first card only'`.
9. `'the hint strikes one option, marks the card not sure and leaves XP at 2'`.
10. `'guide off: the back has no Ken'`.
11. `'never an answer sheet, a done row or a chunky button'`: at every step three separate calls, `box.querySelector('.answer-sheet') === null`, `box.querySelector('.quiz-done-row') === null`, `box.querySelector('.btn-chunky') === null`.
12. `'content strings are text, not markup'`: a question whose `q`, option and `why` contain `<img src=x>`; at every step `[...box.querySelectorAll('img')].every((i) => i.classList.contains('guide'))`.
13. `'no questions: onDone at once with empty maps, nothing drawn, next() false'`: `run({ questions: [] })`; `seen.done` deep-equals `[{ firstTry: {}, sure: {}, cards: [] }]`; `box.querySelector('.fc-front') === null`; `ctl.next() === false`.

- [ ] **Step 2: Run** `node --test tests/flashquiz.test.js`. Expected: FAIL, module not found.
- [ ] **Step 3: Implement** the choice path (kinds `mc` and `best`); for any other kind throw `new Error('kind not built yet')` (Task 11 replaces it). Export the four names from `quiz.js` (the non-inline `renderQuiz` keeps calling them; `guessSteps` is passed its `t`).
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add src/ui/flashquiz.js src/ui/quiz.js sw.js tests/flashquiz.test.js && git commit -m "Flashcards: the flash quiz for choice questions"`

---

### Task 11: `renderFlashQuiz`, check kinds, numbers, reveal, the guess back, the series order

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Modify: `src/ui/flashquiz.js`
- Test: `tests/flashquiz.test.js`

**Interfaces:**
- Consumes: `kindBody`, `hasBody` with `markWrong` and `shuffle` (Task 9); `canReveal`, `revealCard`, `againOrder` (Task 4); `selectAll` (Task 8); `guessSteps`, `answerNode`, `KIND_LABEL` (Task 10); `shuffled` (`../core/questionkinds.js`).
- Produces (same signature as Task 10):
  - `all`, `order`, `match`, `gap`: the front holds `p.quiz-kind` and `kindBody(kind, q, { t, submit, shuffle })`. A wrong check: `tryCard`, `body.markWrong(grade)`, `buzz`, live text `t('fcWrongCheck')`; the body stays as the learner left it.
  - Hint on these kinds: the hint button and panel are Task 10's; taking the hint also calls `body.applyHint(hint)`, exactly as `hintParts(q, null, body.applyHint)` does in `quiz.js` today (it places and locks the first item of an order question, locks one pair of a match question, puts the first letter in a typed gap's placeholder; `all` only gets the count line). The hint changes no XP; the card reports `sure[id] = false`.
  - `num`: `div.quiz-num-row` with `input.text-input.quiz-num` (`inputmode="decimal"`, `aria-label` `numericPh`) and the unit; `div.quiz-actions > button.btn.btn-primary.quiz-check` labelled `t('quizCheck')`; Enter in the input checks; an empty value does nothing. A wrong check: the input gets `fc-wrong-part` and `selectAll(input)` (never a bare `input.select()`); the class goes on the next `input` event. `num` and `gap` are ordinary cards (D11): 2 XP on the first check, 1 after a wrong one, the reveal link after two wrong checks, the comes-back note, and `stakeOf` / `series` apply to them as to any card.
  - Reveal: when `canReveal(card, q)` turns true, a `button.btn.btn-quiet.fc-reveal` labelled `t('reveal')` appears under the check button (once). It runs `revealCard`, reports the card with `xp: 0`, `firstTry: false`, and flips to a back with `result: 'revealed'`, heading `fcAnswer`, no chip; note `fcComesBack` for `earn` with `comesBack`, `againNone` for `topup`, none for `none`.
  - The guess back (a question with a `guess` key): the front shows `p.quiz-guess` as the non-inline `askCard` does and preselects the guess (`chosen`, `aria-pressed`); the back's `answer` is `guessSteps(t, q, value)` with the value that was right.
  - Series (`series: true`): `mc` and `best` draw their buttons from `againOrder(q.options, q.options, q.id)`. `all` draws `q.options` itself inside `allBody`, so its body is given a copy, `kindBody('all', { ...q, options: againOrder(q.options, q.options, q.id) }, …)`. `order` and `match` get `shuffle: (items, seed) => againOrder(items, shuffled(items, seed), q.id)`. `gap` and `num` have nothing to shuffle. Judging (`tryCard`), the hint and the back always use the original `q`.

- [ ] **Step 1: Write the failing tests** (fixtures: the sample's `r1` all, `r2` order, `r3` match, `c1` gap with choices, and `{ id: 'eng.fx.n#r0', q: 'Hoeveel?', number: 4, tolerance: 0.01, unit: 'kV', why: 'w' }`):

1. `'a wrong check outlines the wrong parts, locks nothing and keeps the answer'` for `all`: tick one right and one wrong option, check; the wrong tick has `fc-wrong-part`, no option is `disabled` or `aria-disabled`, both are still `aria-pressed="true"`; live text is `fcWrongCheck`; no back.
2. `'the reveal link comes after the second wrong check, flips to Het antwoord with no chip, and reports 0 XP'`: after one wrong check no `.fc-reveal`; after two, one; click it (`still`): `box.querySelector('.fc-back').getAttribute('data-result') === 'revealed'`, title `Het antwoord`, no `.fc-xp`, `seen.cards[0]` has `xp: 0, firstTry: false`.
3. `'a check kind right on the first check flips with +2 XP'` for `order` and for `match` (answer through the body's buttons).
4. `'a number: an empty check does nothing, a wrong one outlines and selects the field, a right one flips; the button says Controleer'`.
5. `'gap and number are ordinary cards (D11): wrong then right gives +1 XP and the comes-back line; in a series they pay the top-up'`: the word-bank gap `c1` with `comesBack: true`: pick `joule`, check, pick `watt`, check (`still`): `.fc-xp` is `+1 XP`, `.fc-note` is `fcComesBack`, `seen.cards[0]` has `xp: 1, firstTry: false`. The number question the same way (type `3`, check, type `4`, check): `xp: 1`. Then each of the two with `series: true, stakeOf: () => 'topup'`, right at the first check: `.fc-xp` is `+1 XP erbij`, `seen.cards[0].firstTry === true`.
6. `'the guess back shows the guess on the front and guess, now and right on the back'` (`.fc-back .guess-steps` exists, `.fc-answer` holds it).
7. `'in a series the options come in a different order than in the lesson, the same every time'`: `[...box.querySelectorAll('.opt')].map(text)` differs from `q.options` and equals a second render.
8. `'a single choice never offers the reveal link'`.
9. `'the hint on an order question places and locks its first item; the card still earns 2 XP and reports sure false'`: click `.quiz-hint-btn`; the first `.order-slot` is `filled` and `locked` and holds `q.items[0]`; place the other three in order through the pool buttons and check (`still`): `seen.cards[0].xp === 2`, `seen.done[0].sure[q.id] === false`.
10. `'a typed gap: a wrong check outlines the input and does not throw on the fake DOM'` (a copy of `c1` without `choices`): set the `.gap-input` value to `joule`, check: the input has `fc-wrong-part`, no back, no exception (a bare `input.select()` would throw here); dispatch `input` on it: the class is gone.
11. `'in a series an all question shows its options in the againOrder order and is still judged on the original'`: `r1` with `series: true`: the `.opt-text` texts equal `againOrder(q.options, q.options, q.id)`; ticking `kWh` and `Joule` and checking flips with `seen.cards[0].firstTry === true`.

- [ ] **Step 2: Run** `node --test tests/flashquiz.test.js`. Expected: the new tests FAIL with `kind not built yet`.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add src/ui/flashquiz.js tests/flashquiz.test.js && git commit -m "Flashcards: check kinds, numbers, reveal and the series order"`

---

### Task 12: The reel's question card becomes the flash quiz

**Model:** sonnet. **Review:** opus (XP is credited here).

**Files:**
- Modify: `src/ui/lesson.js` (`openReel`: `build`'s `quiz` branch, `partAnswered`, `stripNode`, `attachStrip`, `showLatest`, the `sheetBtn` / `beforeNext` block, the row's Verder handler)
- Test: `tests/lessonreel.test.js`

**Interfaces:**
- Consumes: `renderFlashQuiz` (Tasks 10, 11); `applyPart` with `cards` (Task 5); `CARD_XP` (Task 2).
- Produces inside `openReel` (later tasks use these names):
  - `const ctl = {}`: card index to the object `renderFlashQuiz` returned (Tasks 15 and 17 add entries with the same `{ next() }` shape).
  - `let runXp = 0`: XP earned since this reel opened (`+= res.xp` in `partAnswered`).
  - `const replayMisses = []`: questions with card XP below `CARD_XP`, answered while `passedAtOpen`.
  - `partAnswered(i, pidx, firstTry, sure, cards)`.
- Behaviour:
  - Three modes per question card. **First run** (`!passedAtOpen && !doneAtOpen.has(partId)`): stake `earn`, `comesBack: true`, gated, `onDone` calls `partAnswered`. **Replay** (`passedAtOpen`): stake `none`, gated, `onDone` calls `partAnswered` (0 XP, spacing as today), `onCard` pushes misses to `replayMisses`. **Practice** (a done part of a lesson not yet passed): stake `none`, **not gated**, `onDone` and `onCard` store nothing. `quizRecap` is no longer called.
  - Verder: hidden while a gated card shows a front, shown when a back shows (`onFace`); on an ungated card always shown. Its click and the pager's `beforeNext(i)` both do `ctl[i] && ctl[i].next()` first and page only when that is `false`.
  - `onFace` also toggles `fc-petrol` on the reel card (`face === 'back' && first`).
  - `stripNode` loses its XP line and its `sr` line; a strip is set (`strips[i + 1]`) only when there is a badge or the goal was reached, and it still opens the next card (never the `again` or `done` card, Task 6). `showLatest` and its two callers are deleted.
  - The part-done cue and its screen-reader line no longer ride on the strip, so most parts would lose them. They move to `partAnswered`: every question card gets one `p.sr.part-live[aria-live=polite]` (a sibling of the quiz box, owned by `lesson.js`, not the flash quiz's `.fc-live`). When a first-run micro lesson is done and the lesson is not done by it (`!res.lessonDone`), `partAnswered` sets its text to `t('partDoneLive', pidx + 1, parts.length)` (no XP argument: the card's back already said the XP) and plays the `part` cue once, guarded as today (`try { if (cheerOn(app.state.settings)) playCue('part', app.state.settings); } catch {}`). `attachStrip` no longer plays a cue. Replay and practice set and play nothing.
  - **Leaving halfway (D10).** Nothing is added for it, and nothing may be: `applyPart` is called only from `onDone`, the flash quiz keeps its tries in memory only, and a reel that is closed and opened again builds every card afresh. A micro lesson left before its last card therefore has no part record, no XP and no `again` entry, and its cards come back as fresh first tries. The test below pins it so nobody "fixes" it by storing misses.

- [ ] **Step 1: Rewrite the tests.** In `tests/lessonreel.test.js` add the `still` helper from Task 10 and replace `answerAll` with the helpers below. They answer through the DOM, use one selector per call, and leave the card on its **last back** without paging away (the caller pages):

```js
const frontQ = (card) => { const n = card.querySelector('.fc-front .quiz-q'); return n ? all.find((x) => x.q === n.textContent) : null; };
// true when the front on screen is the card's last question ("Vraag k van n"; a single question has no counter)
const lastFront = (card) => { const c = card.querySelector('.fc-front .fc-count'); const m = c && c.textContent.match(/(\d+) van (\d+)/); return !m || m[1] === m[2]; };
const tap = (card, text) => still(() => [...card.querySelectorAll('.opt')].find((o) => o.textContent.startsWith(text)).click());
const right = (card) => tap(card, frontQ(card).answer);
const miss = (card) => { const q = frontQ(card); tap(card, q.options.find((o) => o !== q.answer)); tap(card, q.answer); };
const nextQ = (card) => card.querySelector('.reel-next').click(); // on a back with a later question: that question's front
// Answers every question of the card on screen right at the first try (the sample's mc and best questions).
function answerAll(card) {
  for (let i = 0; i < 10 && frontQ(card); i++) { const last = lastFront(card); right(card); if (last) return; nextQ(card); }
}
```

Every direct `.opt` click on a **question card** in this file goes inside `still` (under normal motion the flip takes 375 ms and `ctl.next()` holds the card meanwhile); clicks on the guess card stay as they are. Then change these tests, keeping their names where the meaning holds:
  - "answering a part fills its segment…": after part 1 `app.state.xp === 4` (two cards, 2 XP each); no `.reel-strip` on the next card; back on the question card there is no `.quiz-done-row`, the last back is still shown. Rename to "…the next card opens clean, and the question card keeps its last back".
  - "Focus 1: resuming after part 1…": the done part's question card is practice: `.opt` buttons, `PageDown` leaves it without an answer, a right answer shows a back with no `.fc-xp`, `app.state` is the same object before and after.
  - "Focus 2: a passed lesson…": answers flip, no `.fc-xp` anywhere, `app.state.xp` unchanged, no `again` in the record.
  - "the last part ends in the lesson card with the bonus": keep the fixture as it is (three parts done, part 4 swapped to `['r0']`, so one mc card and no guess-back card): after `answerAll` and `PageDown` the done card is on screen, `app.state.xp === 7` (2 for the card, 5 bonus), the record is `passed` and has no `again`. Leave the `+3 XP · +5 bonus` text assertion out here; Task 18 pins the done card's XP line.
  - "XP comes once per part…", "when the questions are done, focus goes to Verder…": adapt to the back and to Verder being shown after the flip.
  - "deck: a forward swipe or key while the answer sheet is up…": becomes "deck: a forward swipe or key on a flipped card brings the next question; the card stays; after the last one it pages".
  - New: `'a retry earns 1 XP for that card and the lesson record lists it in again.q'`: answer part 1's first card wrong then right, the second right: `app.state.xp === 3`, record `again` equals `{ q: ['eng.sample.grid#r0'], got: [], lost: [] }`, the first back read `+1 XP` and the comes-back line.
  - New: `'a badge or goal line still opens the next card; a plain part opens it clean'` (the strip survives for these two only): start from `{ ...defaultState(), dailyGoal: { xp: 20, ts: 0 }, xpDays: { '2026-12-16': 16 } }` (`goalProgress` in `src/core/xp.js` reads exactly these two; `'2026-12-16'` is this file's `today`), so part 1's 4 XP reaches the goal; play part 1 clean, `PageDown`: the card has a `.reel-strip` holding `.part-goal` and no `.part-xp`.
  - New: `'the part-done line and cue are on the question card, not on a strip'`: after part 1, the question card's `.part-live` text is `t('partDoneLive', 1, 4)` (`Microles 1 van 4 klaar`); after a replay part it is empty.
  - New: `'a micro lesson left halfway starts over clean: a missed card gets a fresh first try worth 2 XP and nothing was stored (D10)'`: fresh state; guess, page to part 1's question card; `miss(card)` on its first question (the back reads `+1 XP`); leave with the header cross (the trail is back, as in the test `'the trail shows first; …'`). Assert now: `app.state.xp === 0`, the record has no `parts.push` and no `again`. Open again from the trail, page to the question card: a `.fc-front` with the first question, no `.fc-wrong`, no `.fc-back`. `answerAll(card)`: `app.state.xp === 4` and the record has no `again`.
  - New: `'a module outside the pilot never gets cards'`: play part 1 under `eng.sample`; XP is `partXp(4, 0) === 4`, no `again`, a `.quiz-review` appears as today.

- [ ] **Step 2: Run** `node --test tests/lessonreel.test.js`. Expected: the changed tests FAIL (sheet still there, XP 4 from `partXp`).
- [ ] **Step 3: Implement** in `src/ui/lesson.js`. Do not touch `drawPart`, `finishPart` or the non-reel `draw`.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0` (`tests/quizinline.test.js` still passes: `renderQuiz` is unchanged).
- [ ] **Step 5: Commit** `git add src/ui/lesson.js tests/lessonreel.test.js && git commit -m "Flashcards: the deck's question card flips"`

---

### Task 13: Remove the answer sheet, the recap and the inline quiz

**Model:** sonnet. **Review:** opus (`quiz.js` serves due sessions and tests).

**Files:**
- Modify: `src/ui/quiz.js`, `src/ui/lesson.js` (the `quizRecap` import), `styles.css`, `src/i18n.js`
- Test: `tests/quizinline.test.js`, `tests/brand.test.js`, `tests/reelpager.test.js`, `tests/motion.test.js` (read only: must stay green)

**Interfaces:**
- Produces: `renderQuiz(app, { questions, onDone, onBack, termsOf, onePass, skippable, onScore, flag }, box)`. The options `inline`, `onProgress`, `onClosed` are gone; `quizRecap` is gone.

- [ ] **Step 1: Change the tests first.**
  - `tests/quizinline.test.js`: delete every test whose name starts with `inline:` or `sheet:`, **except** `'sheet: non-inline quiz has no sheet and keeps its classes'`: keep that one, rename it `'the quiz without a deck has no sheet and no flashcard'` and add `assert.equal(box.querySelector('.fc'), null)`. Also delete `'quizRecap lists each question with the right answer and why, no buttons'`, drop `quizRecap` from the file's import, and delete the `next` helper (line 16) when nothing uses it. Keep `'without inline the review card still follows the pass'` and `'reel card: no blanket outline: none; a focus-visible ring'`. Add:

```js
test('the answer sheet, the recap rows and the inline quiz are gone', async () => {
  const src = fs.readFileSync(new URL('../src/ui/quiz.js', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /answer-sheet|quiz-done-row|quizRecap|\binline\b|onClosed|onProgress/);
  assert.doesNotMatch(css, /answer-sheet|quiz-done-row|quiz-again|deck-q-sheet-in|\/\* Deck question \*\//);
  const { STRINGS } = await import('../src/i18n.js');
  for (const k of ['sheetRight', 'sheetWrong']) { assert.ok(!(k in STRINGS.nl)); assert.ok(!(k in STRINGS.en)); }
});
```

  - `tests/brand.test.js`: delete `'the wrong sheet gives its muted labels and icons the card colour…'`; add `'the brick outline and its label reach contrast on the card in both themes'`: for every theme `contrast(color(name, 'bad'), color(name, 'card')) >= 4.5`.
  - `tests/reelpager.test.js`: in `'the answer sheet is stacked above the sticky reel row…'` drop the `.answer-sheet` line and rename to `'the pager block adds no second chunky look'`; in `'the shared chunky button grows with its label…'` drop the three `.answer-sheet` lines and the second half of the name.

- [ ] **Step 2: Run** `node --test tests/quizinline.test.js`. Expected: the new test FAILS.
- [ ] **Step 3: Remove.** `quiz.js`: `quizRecap`, `sheetN`, `answerSheet`, `showSheet`, `proceed`, `doneRow`, `rows`, `drawn`, `doneFired`, `sheetEl`, `quietUntil`, every `inline` branch in `answer`, `askCard` and `draw`, the options `inline`, `onProgress`, `onClosed`, and the imports that become unused (`guide` stays for the review card; check `burst`). `styles.css`: the whole `/* Deck question */` block except the line `.quiz-opts .opt:disabled { cursor: default; }`, which moves to the top of `/* Deck flashcard */`; the two `.answer-sheet .btn-chunky` rules in the chunky block; the `/* Lesson reel: quiz rows */` block at the end of the file; in the comment at line ~1152 drop "the recap". Keep `.shake`, `.ok-glow`, `.sheet`, `.sheet.up` in `/* Deck motion */` (`tests/motion.test.js` names them). `i18n.js`: remove `sheetRight` and `sheetWrong` in both tables; remove `reelAgain` only if `grep -rn "reelAgain" src tests e2e` shows no other use.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`, in particular `tests/quizonepass.test.js`, `tests/quietbuttons.test.js`, `tests/reviewskip.test.js`, `tests/practicetest.test.js`, `tests/motion.test.js`.
- [ ] **Step 5: Commit** `git add src/ui/quiz.js src/ui/lesson.js src/i18n.js styles.css tests/ && git commit -m "Flashcards: the answer sheet, the recap and the inline quiz go"`

---

### Task 14: Quiet Terug and Verder, a one-line header

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Modify: `src/ui/lesson.js` (`partBar`, `openReel`'s row and header), `styles.css` (the `/* Lesson reel */` rules for `.reel-row`, `.reel-hint`)
- Test: `tests/lessonreel.test.js`, `tests/reelpager.test.js` ("the stylesheet has the reel section on the look tokens only", only if it pins a changed rule)

**Interfaces:**
- Produces:
  - Row: `div.reel-row` with `button.btn.btn-quiet.reel-prev` (chevron-left, `reelBack`) and `button.btn.btn-quiet.reel-next` (`reelNext`, chevron-right). Neither is `btn-chunky`. The class names `reel-prev` and `reel-next` stay.
  - `partBar(t, parts, doneSet, current, onJump, { grewFrom, quietLabel })`: with `quietLabel` the `p.part-bar-label` also has the class `sr`.
  - In the reel the place line reads `${placeText} · ${t('partLine', done, total)}` (just the count when there is no place text), class `lesson-place reel-place`, and is refreshed in `refreshBar`.

- [ ] **Step 1: Write the failing tests** in `tests/lessonreel.test.js`:

```js
test('deck: Terug and Verder are quiet text buttons on every card; the done card keeps its primary button', async () => {
  const { app } = fakeApp(); const root = await open(app);
  cur(root).querySelector('.opt').click(); key('PageDown');
  const row = cur(root).querySelector('.reel-row');
  for (const b of row.querySelectorAll('button')) { assert.ok(b.classList.contains('btn-quiet')); assert.ok(!b.classList.contains('btn-chunky')); }
  assert.equal(root.querySelectorAll('.reel-card .reel-row .btn-chunky').length, 0);
  assert.match(row.querySelector('.reel-next').textContent, /Verder/);
});
test('deck: the place and the count share one line above the bar; the bar keeps its own label for screen readers only', async () => {
  const { app } = fakeApp(withParts(done('push'))); const root = await open(app);
  assert.equal(root.querySelectorAll('.lesson-place').length, 1);
  assert.match(root.querySelector('.lesson-place').textContent, /1 van 4$/);
  assert.ok(root.querySelector('.part-bar-label').classList.contains('sr'));
});
```

Rename `'deck: a read card always shows the chunky Verder; …'` to `'deck: a read card always shows Verder; a question card only on a back'` and drop its `btn-chunky` assertion. Add to the non-pilot test: `.part-bar-label` has no `sr` class.

- [ ] **Step 2: Run** `node --test tests/lessonreel.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement.** CSS, replacing the three `.reel-card > .reel-row` rules: the row is `display: flex; justify-content: space-between; align-items: center; min-height: 52px; padding: 4px 0; border-top: 1px solid var(--hairline); background: var(--card)`, still `position: sticky; bottom: 0; margin-top: auto`; its buttons are `flex: 0 0 auto; min-height: 44px; min-width: 44px; font-size: var(--text-sm)`; `.reel-next { margin-left: auto; }`; `.reel-hint` moves to `bottom: 64px`; under `.screen.lesson.reel-on`, `.part-bar-wrap { margin-bottom: 4px; }`. The first read card's peek line (`deckPeek`) stays.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0` (`tests/quietbuttons.test.js`, `tests/typespacing.test.js`).
- [ ] **Step 5: Commit** `git add src/ui/lesson.js styles.css tests/ && git commit -m "Flashcards: quiet Terug and Verder, one header line"`

---

### Task 15: The guess card flips; the open question is a flashcard

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Modify: `src/ui/lesson.js` (`openReel`'s `pre` and `example` branches only; `preNodes`, `exampleContent` and `exampleNodes` stay for the old flow)
- Test: `tests/lessonreel.test.js`

**Interfaces:**
- Consumes: `flipTo`, `autoGrow` (Task 8); `ctl`, `unlock`, `setGate` (in `openReel`). `ex` below is `lesson.example`, the object `exampleContent` reads today (`normaliseModule` derives it from the part's example).
- Produces:
  - Guess card: `div.fc` in `.pre-box`. Front `div.fc-face.fc-front`: `p.fc-count` (only with 2 or more guesses), `p.muted.small` `preHint`, `p.quiz-q`, then options (`div.quiz-opts > button.opt`) or, for a number, the `quiz-num-row` and `button.btn.btn-primary.pre-next` labelled `t('fcGuessBtn')`. A pick stores `guesses[n]` once (an empty number is `'?'`) **and, on the last guess, unlocks the card, both synchronously at the pick and before any flip timer** (the same rule as Review Focus 1), then flips to `div.fc-face.fc-back.fc-guess`: `p.fc-label` `fcGuessLabel`, `p.fc-answer` with the guess, `p.muted` `fcGuessLine`. No Ken, no chip, no brick, no buzz, and the right answer is nowhere in the card. `ctl[i] = { next() }`: when a later guess exists and the current one is given, it draws that guess's front at once (also in the middle of a flip, whose timers then do nothing) and returns `true`; in every other case it returns `false`, so on the last guess a swipe or key right after the tap pages on. (The many existing tests that do `cur(root).querySelector('.opt').click(); key('PageDown');` under normal motion rely on this and stay unchanged.) A number guess flips on its `Gok` button and on Enter in the field.
  - Open card (a part whose `example.kind === 'faded'`): `div.fc`. Front `div.fc-face.fc-front.fc-open`: `prose('teach-text', ex.text, terms)`, `picturesOf('example')`, `p.example-ask`, `textarea.text-input.fc-grow` (`rows: 2`, no `cols`, `maxlength: 600`, placeholder `lessonWhatNextPh`, `aria-label` the ask, `autoGrow`; no `scrollIntoView`, `select` or `CSS.supports` call outside Task 8's guarded helpers), `button.btn.btn-ghost.fc-turn` `t('fcTurn')`, `filmLink(level)`. `Draai om` works with an empty field and flips (`confirm: false`) to `div.fc-face.fc-back.fc-open-back`: when the text is not blank `p.fc-label` `fcYouWrote` and `p.fc-wrote.small` with the text as a text node, `hr.fc-rule`; then `p.fc-label` `fcModel` and `prose('teach-text reveal', ex.reveal, terms)`; then `endExtras()` when it is the last read card of the last part. The flip unlocks the card. No buttons, no chip, no Ken, nothing stored.
  - A worked example card is unchanged.

- [ ] **Step 1: Write the failing tests** (the open card needs a faded example: `sampleModule('nl', (l) => { l.parts[3].example = { kind: 'faded', text: 'Een gezin kookt.', ask: 'Wat vraag je?', reveal: 'Vraag naar de piek.' }; })` through `normaliseModule`, served with `fakeApp(state, theMod)`):

1. `'the guess card flips to Jouw gok: no answer, no XP, no Ken, and Verder shows'`: click the option `Joule` (a wrong guess) inside `still`; `.fc-guess .fc-answer` is `Joule`; the card's text does not contain the why `Vermogen meet je in watt.`; no `.fc-xp`, no `.fc-wrong`, no `img.guide`; `.reel-next` is not hidden; `app.state.xp === 0`; `PageDown` goes to card 1.
2. `'the open card: a two-row field without cols that fills the card; Draai om works empty'`: `textarea.fc-grow` has `rows` 2, `getAttribute('cols') == null`, `aria-label` `Wat vraag je?`; the card is locked (`PageDown` stays); click `.fc-turn` inside `still`; `.fc-open-back` holds `Vraag naar de piek.`, no `.fc-wrote`; no `button` inside `.fc-open-back`; no `.fc-xp`; the card is unlocked.
3. `'the open card shows what he typed as text and stores none of it'`: set `textarea.value = '<img src=x onerror=1> mijn zet'`, turn; `.fc-wrote` `textContent` equals the value; `.fc-wrote img` is null; `JSON.stringify(app.state)` does not contain `mijn zet`; XP unchanged; the record has no `again`.
4. `'outside the pilot the faded example keeps its reveal button'` (`eng.sample`: `.reveal-btn` exists, no `.fc`).
5. `'a number guess flips on the Gok button; an empty field is stored as a question mark'`: module with `l.pre = [{ q: 'Hoeveel volt?', number: 230, unit: 'V', why: 'w' }]`; the front has `input.quiz-num` and a `.pre-next` button whose text is `Gok`, no `.opt`; the card is locked; set the input's `value = '110'`, click `.pre-next` inside `still`: `.fc-guess .fc-answer` text contains `110`, the card's text does not contain `230`, the card is unlocked. A second run with the field left empty: `.fc-answer` text is `?`.
6. `'the guess is stored and the card unlocked at the pick, before the flip'`: normal motion (no `still`): click an option, then at once `key('PageDown')`: `at(root) === 1`.

- [ ] **Step 2: Run** `node --test tests/lessonreel.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`. Then one manual look (builder, in a browser at 390 px with `npm run serve`): type six lines in the open card; the field grows down, the page does not scroll sideways.
- [ ] **Step 5: Commit** `git add src/ui/lesson.js tests/lessonreel.test.js && git commit -m "Flashcards: the guess card flips, the open question is a card"`

---

### Task 16: The trail: the Herhaling stop, Klaar without a number

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Modify: `src/ui/lessontrail.js`, `src/i18n.js` (`trailDone`), `src/ui/lesson.js` (`earlierOf`, `drawReel` passes `pending`)
- Test: `tests/lessontrail.test.js`, `tests/lessonreel.test.js` (one test for `earlierOf`)

**Interfaces:**
- Consumes: `lessonCards`, `seriesOf` (Task 5); `trailAgain`, `trailAgainSub`, `trailAgainGo` (Task 1).
- Produces:
  - `trailModel(state, meta, lesson, { filmMain = false, pending = 0 } = {})`. When the lesson is finished and `pending > 0`, one stop `{ title: '', state: 'now', again: true, n: pending, card: <index of the again card>, cards }` (`cards` is the count from Task 6, without the again card) is inserted after the last part and before the `test` stop, and `start` is that card index. `nowIndex` stays `-1`. Stops no longer carry `xp`; the `partXp` import goes.
  - `lessonTrail`: an `again` stop shows the title `t('trailAgain')`, the sub line `t('trailAgainSub', n)`, the `repeat` icon in the disc, Ken next to it as on any `now` stop, and the go button reads `t('trailAgainGo')`.
  - `trailDone` is the plain string `Klaar` / `Done` in both tables.
  - In `src/ui/lesson.js`: `export const earlierOf = (lesson, mod) => …`, the list `partQuizFor` computes inline today (`placeOf(lesson.id)`, the topic's lower levels, looked up in `mod.lessons`, `[]` without a place). `partQuizFor` and `quizFor` call it now; `drawReel` here and `pool()` in Task 17 use it too, so the lists can never differ.
  - `drawReel`: `pending` is `seriesOf(rec, lessonCards(lesson, { earlier: earlierOf(lesson, mod) })).length` when the record is `passed`, else `0`.

- [ ] **Step 1: Write the failing tests** in `tests/lessontrail.test.js`:

```js
test('trailModel: a passed lesson with cards pending gets a Herhaling stop that is now, before the test stop; none pending, no stop', () => {
  const st = stateWith(done('push', 'kwh', 'phases', 'peak'), { passed: 1 }); // the file's own builders
  const m = trailModel(st, withTest, lesson, { pending: 2 });
  const i = m.stops.findIndex((s) => s.again);
  assert.equal(m.stops[i].state, 'now'); assert.equal(m.stops[i].n, 2);
  assert.equal(m.stops[i + 1].state, 'test');
  assert.equal(m.stops[i].card, reelCards(lesson).findIndex((c) => c.kind === 'again'));
  assert.equal(m.start, m.stops[i].card); assert.equal(m.nowIndex, -1);
  assert.equal(m.stops[i].cards, reelCards(lesson).length - 1, 'the again card is not counted');
  assert.ok(!trailModel(st, withTest, lesson, { pending: 0 }).stops.some((s) => s.again));
  assert.ok(!trailModel(stateWith(done('push', 'kwh')), withTest, lesson, { pending: 2 }).stops.some((s) => s.again), 'not before the lesson is passed');
});
test('lessonTrail: the Herhaling stop has its title, "2 kaarten", Ken, and the button continues the repeat at the again card', () => {
  // render with pending 2; assert texts 'Herhaling', '2 kaarten', 'Verder met de herhaling'; click .trail-go and the stop button: onStart got the again card index both times
});
test('done stops read Klaar without a number', () => {
  // render a half-done lesson; every .trail-row with a done stop has sub text exactly 'Klaar'
});
```

Write the two commented tests as real assertions with the file's `app(st)`, `lessonTrail(app(st), { lesson, model, onStart })` and `el.querySelectorAll('.trail-stop')`, as `'lessonTrail: tapping a done stop opens its first card; …'` does. Change `'copy exists in nl and en'`: `tr('trailDone')` is `Klaar` (drop the `/5/` match), and drop `assert.ok(m.stops[0].xp > 0)` in the first test. In `tests/lessonreel.test.js` add `'partQuizFor and earlierOf: a lesson without a place has no earlier lessons'`: `earlierOf(lessonNl, mod)` deep-equals `[]` and `partQuizFor(lessonNl, 0, mod)` has the ids `#r0`, `#c0` as before.

- [ ] **Step 2: Run** `node --test tests/lessontrail.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add src/ui/lessontrail.js src/ui/lesson.js src/i18n.js tests/lessontrail.test.js tests/lessonreel.test.js && git commit -m "Flashcards: the Herhaling stop on the trail"`

---

### Task 17: The repeat series card

**Model:** sonnet. **Review:** opus (XP top-up, resume, replay).

**Files:**
- Modify: `src/ui/lesson.js` (`openReel`: the `again` branch of `build`, `gate`, the `skip` predicate, quiz-card modes)
- Test: `tests/lessonreel.test.js`

**Interfaces:**
- Consumes: `renderFlashQuiz` with `series`, `stakeOf`, `intro` (Tasks 10, 11); `applyTopUp`, `lessonCards`, `seriesOf` (Task 5); `ctl`, `runXp`, `replayMisses` (Task 12); `earlierOf` and `trailModel`'s `start` (Task 16).
- Behaviour:
  - `ai` = the index of the `again` card. `pool()` = `lessonCards(lesson, { earlier: earlierOf(lesson, mod) })`, **without** `guesses`: the guess-back question then comes as a plain card with no `guess` key, so in the series it is an ordinary front in the same run and after a reload alike (`replayMisses` are matched to it by id). `seriesNow()` = the members of `pool()` that are in `seriesOf(lessonsNow()[lesson.id], pool())` or in `replayMisses`, in pool order, each once.
  - `skip(i)`: `i === ai`, the card is not built yet, and `seriesNow()` is empty. Once built it is never skipped.
  - The card is built on first entry from `seriesNow()` at that moment. A question is `topup` when its id is pending in the record at build time, else `none`. `intro`: `againIntro` when any card is `topup`, else `againIntroPractice`. It is gated until its `onDone`.
  - `onCard` for a `topup` card: `applyTopUp(app.state, { subject, lessonId: lesson.id, qid: q.id, ok: firstTry }, app.today(), Date.now())`; when the returned state is a new object, `app.setState` it and `runXp += xp`. One save per card, at the answer.
  - Opened at the `again` card from the trail (`startCard === ai`): every question card in this reel is in practice mode (not gated, stake `none`, nothing stored), so swiping back never traps the learner.
  - The lesson is passed and the bonus credited by the last micro lesson, before the series; the series changes neither.

- [ ] **Step 1: Write the failing tests.** No test here drives an `all`, `order`, `match` or `gap` body: the sample's parts 2 to 4 hold those kinds, so the fixtures below keep every card that is played to `mc` and `best`. Helpers (with `miss`, `right`, `nextQ`, `answerAll` from Task 12):

```js
const A = `${LESSON_ID}#r0`; const B = `${LESSON_ID}#c0`;
// Part 4 asks three choice questions; parts 1 to 3 are done, so the reel opens at part 4.
const seriesMod = (ask = ['r0', 'c0', 'r4']) => normaliseModule(sampleModule('nl', (l) => { l.parts[3].ask = ask; }));
const seriesApp = (extra = {}, ask) => fakeApp(withParts(done('push', 'kwh', 'phases'), extra), seriesMod(ask));
// From the trail's Verder to part 4's question card.
const toQuiz = (root) => { for (let i = 0; i < 6 && !cur(root).querySelector('.fc-front .quiz-q'); i++) key('PageDown'); return cur(root); };
// A passed lesson: every part done. Its trail stops are buttons; stop 4 opens part 4's first card (replay mode).
const passedApp = (extra = {}, ask) => fakeApp(withParts(done('push', 'kwh', 'phases', 'peak'), { passed: 9, read: 9, ...extra }), seriesMod(ask));
const openPart4 = async (app) => { const root = await openTrail(app); root.querySelectorAll('.trail-stop')[3].click(); return root; };
```

Tests 1, 2, 3, 7 and 8 use `seriesApp` + `open` + `toQuiz`; tests 4, 5 and 6 use `passedApp`. The tests:

1. `'no misses: the swipe from the last question card lands on the done card, and back from done lands on the last question card'`: `answerAll`, `PageDown`: `.lesson-done` on screen; `ArrowLeft`: the card on screen is the question card (`.fc-back`), not `.again-card`.
2. `'two misses: the again card shows Herhaling · kaart 1 van 2 with the intro once, options in a new order, and is locked until both are done'`: `miss`, `nextQ`, `miss`, `nextQ`, `right`, `PageDown`: the card on screen has the class `again-card`; header text, `.fc-intro` on card 1 only, option order differs from the question's `options`, `PageDown` on the unanswered front stays with the hint.
3. `'right in one go gives +1 XP erbij and saves at once; a retry gives the no-extra line and nothing; both are settled'`: after card 1 `app.state.xp` rose by exactly 1 and the record's `again.got` holds the id **before** Verder is pressed; after card 2 (a retry) XP is unchanged and `again.lost` holds its id; `pendingAgain(record)` is `[]`; the card unlocks and `PageDown` reaches the done card.
4. `'resume: a passed lesson with one card pending opens from the trail at the again card, kaart 1 van 1; the other cards are practice'`: `passedApp({ again: { q: [A, B], got: [A], lost: [] } })` (both ids are part 4's in `seriesMod`); the trail has the Herhaling stop; `.trail-go` opens the again card with `Herhaling · kaart 1 van 1`; `ArrowLeft` goes to the last question card, which is not locked (`ArrowRight` comes back); right in one go: XP +1 once; opening the lesson again shows no Herhaling stop.
5. `'replay of a passed lesson: a card missed now comes back as practice with no chip and no XP; nothing is stored'`: `passedApp()` without `again`; `openPart4`, `toQuiz`, `miss`, `nextQ`, `right`, `nextQ`, `right`, `PageDown`; the again card's intro is `againIntroPractice`; its back has no `.fc-xp` and no `.fc-note`; `app.state.xp` unchanged from start to done; the record still has no `again`.
6. `'replay with a card still pending from the first run: that one card still gives +1, once'`: `passedApp({ again: { q: [B], got: [], lost: [] } })`; `openPart4`, `toQuiz`, `miss` on `r0`, the other two right, `PageDown`: the series has two cards (`kaart 1 van 2`), the intro is `againIntro`; `r0`'s back has no `.fc-xp` (practice), `c0`'s back reads `+1 XP erbij`; XP rose by exactly 1; the record's `again` is `{ q: [B], got: [B], lost: [] }` (the replay miss was never stored).
7. `'a pending id whose question is gone is ignored: the again card is skipped'` (Review Focus 3): `seriesApp({ again: { q: ['eng.sample.grid#r9'], got: [], lost: [] } })`; `answerAll`, `PageDown` lands on `.lesson-done`; reopened, the trail has no Herhaling stop.
8. `'XP is never given twice: the series played, the lesson replayed, the series skipped'`: `seriesApp()`, one miss, the series played right (XP is then 2 + 2 + 1 + 5 + 1 = 11); then on the same `app` `openPart4`, `toQuiz`, `answerAll`, `PageDown` (lands on done: nothing pending, nothing missed): `app.state.xp` is still 11 and the record's `again` is unchanged.
9. `'the guess-back card in the series is a plain card'`: `passedApp({ again: { q: [`${LESSON_ID}#p0`], got: [], lost: [] } })`, opened with the trail's `.trail-go` (the Herhaling button): the front's `.quiz-q` is the pre question `Welke eenheid meet vermogen?`, there is no `.quiz-guess` and no `.chosen` option; right in one go gives `+1 XP erbij`.

- [ ] **Step 2: Run** `node --test tests/lessonreel.test.js`. Expected: FAIL (the again card is always skipped since Task 6).
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add src/ui/lesson.js tests/lessonreel.test.js && git commit -m "Flashcards: the repeat series at the end of the lesson"`

---

### Task 18: The lighter end screen

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Modify: `src/ui/lessonview.js`, `src/ui/lesson.js` (`doneView`), `styles.css` (one rule next to `.view-hero`)
- Test: `tests/lessonview.test.js`, `tests/lessonreel.test.js`

**Interfaces:**
- Consumes: `runXp` (Task 12, raised by Task 17).
- Produces:
  - `lessonView(app, { ..., minimal = false })`. With `minimal`: no `p.view-walked`, no `p.view-gist`, no `p.view-place`; the root also has the class `minimal`. Everything else, and the whole view without `minimal`, as today.
  - CSS (spec 7, the hero cap): `.lesson-view.minimal .view-hero { max-height: 40vh; }` on the line after the `.view-hero` rule (`.view-hero` already has `overflow: hidden`).
  - `doneView(res)` in `reelMode`: `minimal: true`; `celebration(app, …)` is called with `{ ...res, xp: runXp }` instead of `res`, so its hidden live summary says the same XP as the visible line (`res.xp` alone is the last part plus the bonus); the view's `celebration` list is at most two visible lines: the XP line (`p.xp-line.xp-rise` with `` `+${runXp} XP` `` when `runXp > 0`, else `p.muted` `lessonRetake`), then at most one celebration node: from `celebration(...)`'s `nodes`, only when `c.big && c.big.kind !== 'lesson'`, the node that is not `.celebrate-head`, `.done-mark`, `.quiet-line`, `.sr` and not `c.goal`. The `.sr` live node is kept (it is not visible). `more` leaves out `guessCard()`. Outside `reelMode`, `doneView` is today's.

- [ ] **Step 1: Write the failing tests.**

`tests/lessonview.test.js`:

```js
test('minimal: the hero, the heading, the lines given, one primary button, the quiet link and More; no walked line, gist or place', () => {
  const v = lessonView(mk(defaultState()), { lesson: { gist: 'De kern.' }, partsDone: 5, partsTotal: 5, place: 'Het net · Gevorderd', minimal: true, celebration: [h('p', { class: 'xp-line' }, '+27 XP')], next: { label: 'X' }, onNext() {}, onBack() {}, more: [h('p', {}, 'm')] });
  for (const sel of ['.view-walked', '.view-gist', '.view-place']) assert.equal(v.querySelector(sel), null, sel);
  assert.ok(v.classList.contains('minimal'));
  assert.ok(v.querySelector('.view-hero')); assert.equal(v.querySelectorAll('.route-dot').length, 5);
  assert.equal(v.querySelector('.view-title').textContent, t('viewTitle')); // this file's translator is English
  assert.equal(v.querySelectorAll('.btn-primary').length, 1); assert.ok(v.querySelector('.view-back')); assert.ok(v.querySelector('details.more'));
});
test('without minimal the view is as before', () => {
  const v = view(defaultState());
  for (const sel of ['.view-walked', '.view-gist', '.view-place']) assert.ok(v.querySelector(sel), sel);
  assert.ok(!v.classList.contains('minimal'));
});
test('the minimal hero is capped at 40vh', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /\n\.lesson-view\.minimal \.view-hero \{ max-height: 40vh; \}/);
});
```

(The file's helpers are `mk(state)` and `view(state, over)`; there is no `app()`. Add `import fs from 'node:fs';`.)

`tests/lessonreel.test.js`: change `'the last part ends in the lesson card with the bonus'` (Task 12's fixture: three parts done, part 4 = `['r0']`) to assert on the done card: exactly one `.xp-line` whose text is `+7 XP` (the run's total, 2 for the card plus the bonus; no `· +5 bonus`), the `.sr` live line's summary (after `await new Promise((r) => setTimeout(r, 80))`) contains `+7 XP`, no `.view-walked`, `.view-gist`, `.view-place`, at most one visible child in `.view-quiet` besides the XP line, and `details.more` holds no `.guess-review`. Add `'a replay ends with the refresher line and no XP line'` (Task 17's `passedApp()` and `openPart4`, played clean), `'a run with a top-up counts it'` (Task 17's `seriesApp()`, one miss, the series right: the run is 1 + 2 + 2 + 5 + 1, so the line reads `+11 XP`), `'a resumed series ends with the XP of that run'` (Task 17 test 4's state: `+1 XP`), and to the non-pilot test: its done view still has `.view-walked` and, after a guess, `.guess-review`.

- [ ] **Step 2: Run** `node --test tests/lessonview.test.js tests/lessonreel.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0` (the level-up tests in `tests/lessonreel.test.js` stay green: `levelUpStep` is untouched).
- [ ] **Step 5: Commit** `git add src/ui/lessonview.js src/ui/lesson.js tests/ && git commit -m "Flashcards: a lighter end screen in the deck"`

---

### Task 19: `e2e/micro.mjs`: the flashcards in a real browser

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Modify: `e2e/micro.mjs`

**Interfaces:**
- Consumes: the DOM contract of Tasks 10 to 18 (`.fc-front`, `.fc-back[data-result]`, `.fc-xp`, `.fc-wrong`, `.fc-wrong-label`, `.fc-buzz`, `.fc-fade`, `.reel-next`, `.fc-count`, `textarea.fc-grow`, `.fc-turn`, `.trail-go`).
- Produces: the sections below in `microSections` (so `e2e/smoke.mjs` runs them too). Screenshots go to `out`.

- [ ] **Step 1: Repair the existing sections** so they describe the new flow (they are red since Task 12). This file runs in a real browser: selectors such as `.fc-back[data-result="retry"]` and comma lists are fine here, unlike in `tests/`.
  - `answerOnCard`: scope to `.fc-front`; after a click wait for `.fc-back` (`page.locator(`${CUR} .fc-back`).waitFor()`).
  - `pressSheet` becomes `pressNext`: clicks `${CUR} .reel-next`.
  - `reelSection`: replace the sheet checks with: after an answer `.fc-back` is up and exactly one visible `Verder` exists in the card; `Verder` brings question 2 (`.fc-count` `Vraag 2 van 2`), with no `.quiz-done-row` above it; after the last answer `.part-bar .part-done` is 1; the next card has no `.reel-strip`; the reload check stays.
  - `deckSection`: `.reel-next` is visible and is **not** `.btn-chunky`; "a swipe while the sheet is up" becomes "a left swipe on a flipped card brings the next question or, on the last, the next card"; numbers are checked with `.quiz-check`.
  - `reelReducedSection` stays.
- [ ] **Step 2: Add `flashSection(width)`** for 320 (640 high), 360 (700) and 390 (844), `hasTouch: true`, the real lesson `eng.gridbasics.balance` with a fresh state. Checks, each a `check(...)` with a message:
  1. Guess card: tap an option; the back says `Jouw gok`; no `.fc-xp`.
  2. On **every** question front of the lesson (loop until the done card, answering through the lesson's own data as `deckSection` does): the reel card's bottom edge is inside the viewport; `scrollWidth <= clientWidth` on the card and on `documentElement`; at 390 × 844 the first option's box is fully inside the card's visible area above `.reel-row` without scrolling; at every width each option, after `scrollIntoView({ block: 'nearest' })`, lies fully between the card's top and the top of `.reel-row`.
  3. First question card: tap a wrong option. Within 100 ms `.fc` has `fc-buzz`; the option has `fc-wrong`, `aria-disabled="true"`, the text `Niet goed`; its computed `outline-style` is `solid`. Tap it again: still one `.fc-wrong`, no back. Screenshot `flash-<w>-wrong.png`.
  4. Tap the right option: `.fc-back[data-result="retry"]` appears within 1 s; `.fc-xp` is `+1 XP`; the comes-back line is there; exactly one visible `Verder` in the card. Screenshot `flash-<w>-back-retry.png`. Answer the next card right at once: `data-result="first"`, `+2 XP`, the reel card's computed border colour equals `--accent`. Screenshot `flash-<w>-back-first.png`.
  5. Review Focus 5 (320 only): take the hint, lock two wrong options, then repeat check 2 on that front.
  6. Open card (the lesson's faded example): the textarea's right edge is at most the card's inner right edge; type six lines; its height grew, `scrollWidth <= clientWidth` on the card, computed `resize` is `none`. Screenshots `flash-<w>-open-front.png`, then after `Draai om` `flash-<w>-open-back.png`; the back has no button except the row's.
  7. Finish the lesson's last micro lesson: the again card reads `Herhaling · kaart 1 van N` with N at least 1 (one miss was made in check 3). Screenshot `flash-<w>-series.png`. Answer card 1 right: `+1 XP erbij`; state XP rose by 1.
  8. If N is 2 or more: reload now. The trail shows `Herhaling` and `Verder met de herhaling`; that button opens `Herhaling · kaart 1 van N-1`; XP is what it was before the reload. (If the lesson gives N = 1, make a second miss in check 4's follow-up card so N is 2; the section must exercise the resume.)
  9. Finish the series; the done card: one `.xp-line`, no `.view-walked`, `.view-gist`, `.view-place`; the hero's height is at most 40% of the viewport height. Screenshot `flash-<w>-end.png`.
- [ ] **Step 3: Add `flashReducedSection`** (390, `reducedMotion: 'reduce'`): a wrong tap gives the outline and no `fc-buzz` class; a right tap shows `.fc-back` with `fc-fade` within 50 ms (no 375 ms wait); `getComputedStyle(back).animationName` is `deck-fc-fade`.
- [ ] **Step 4: Add `flashDarkSection`** (390, `colorScheme: 'dark'`): a wrong option, a first-try back and the series card, one screenshot each (`flash-390-dark-*.png`); the wrong label's computed colour differs from the option text's; no horizontal scroll.
- [ ] **Step 5: Register** all of them in `microSections` with names like `flashcards at 320 px: buzz and lock, flip, repeat series, reload resumes`.
- [ ] **Step 6: Run** `node e2e/micro.mjs`. Expected: every line `ok`, last line `ok   micro lessons and the lesson reel…`. A failing check that shows a real layout fault (the card's bottom edge outside the viewport, an option under the row) is fixed in `styles.css` or `measure()` in this task and noted in the report.
- [ ] **Step 7: Commit** `git add e2e/micro.mjs styles.css src/ui/lesson.js && git commit -m "Flashcards: browser checks at 320, 360 and 390 px"`

---

### Task 20: `e2e/look.mjs`: the look and the screenshots for Merijn

**Model:** sonnet. **Review:** sonnet.

**Files:**
- Modify: `e2e/look.mjs`

- [ ] **Step 1: Repair `playToEnd`**: drop the `.sheet .btn-chunky` branch; when the card on screen has a `.fc-back`, click its `.reel-next`; question text is read from `.fc-front .quiz-q`; `primary` no longer expects a chunky Verder on reel cards (`.reel-next:not([hidden])` is the way on); a `.fc-turn` button is clicked when present.
- [ ] **Step 2: Change the `lesson-end` screen's `extra`**: assert no `.view-walked`, `.view-gist`, `.view-place`, exactly one `.xp-line`, and drop the `guess-review` label check (the card is no longer in More for the pilot).
- [ ] **Step 3: Add three screens** to `SCREENS` (they run at 390 × 844 and 320 × 640, light and dark, with the common checks): `flash-front` (the first question card of `eng.gridbasics.voltage`, seeded with part `drop` done: the first option fully visible at 390), `flash-wrong` (one wrong option tapped: at most one bubble, the label visible), `flash-back` (answered right: `img.guide` loaded and inside the viewport, one visible Verder).
- [ ] **Step 4: Run** `node e2e/look.mjs`. Expected: every line `ok`, last line `ok   the look holds at 390x844 and 320x640, light and dark`.
- [ ] **Step 5: Collect the screenshots for Merijn** (spec test 23): copy from `e2e/out` and `e2e/out-look` into `.superpowers/sdd/2026-12-21-deck/flashcards/after/`: front, wrong try, back first try, back retry, open front and back, pre back (add one `page.screenshot` after check 1 of `flashSection(390)` if missing), series card, end screen, plus the dark set. This folder is not served and not in `SHELL`.
- [ ] **Step 6: Commit** `git add e2e/look.mjs e2e/micro.mjs && git commit -m "Flashcards: the look checks and the screenshots"`

---

### Task 21: Full checks, cache bump, push readiness

**Model:** sonnet (the integrator runs it). **Review:** opus, the final review of the whole `flashcards` branch: `git diff <base>..HEAD`, where `<base>` is `git merge-base flashcards claude/improvisation-practice-game-voon91`.

**Files:**
- Modify: `sw.js` (`CACHE`), `docs/superpowers/plans/model-ledger.md`

- [ ] **Step 1: Confirm the scope.** `git diff <base>..HEAD --stat` touches only the files in the File map, the tests and `e2e/`. `grep -n "REEL_MODULES" src/core/reel.js` still shows `['eng.gridbasics']`. `grep -rn "innerHTML\|html:" src/ui/flashcard.js src/ui/flashquiz.js` prints nothing, and neither does `git diff <base>..HEAD -- src/ui/lesson.js src/ui/lessontrail.js src/ui/lessonview.js src/ui/quizkinds.js | grep "^+.*\(innerHTML\|html:\)"` (no new line in the touched UI files sets markup). `grep -rn "renderFlashQuiz\|applyTopUp\|minimal: " src | grep -v "^src/ui/flashquiz.js\|^src/core/course.js"` shows callers in `src/ui/lesson.js` only (and the `minimal` parameter in `lessonview.js`). No migration file and nothing under `supabase/` changed.
- [ ] **Step 2: Check `SHELL`.** `sw.js` lists `'src/core/cards.js'`, `'src/ui/flashcard.js'`, `'src/ui/flashquiz.js'`, each once; no asset was added; `node --test tests/sw.test.js tests/swshell.test.js` passes.
- [ ] **Step 3: Bring the branch up to date, then bump `CACHE`.** `git fetch` and merge `origin/claude/improvisation-practice-game-voon91` into `flashcards` (other streams pushed meanwhile; resolve `sw.js` by keeping both sides' `SHELL` entries). Then bump `CACHE` in `sw.js` by one from whatever the working branch has at that moment (`vantage-point-v751` at 44ca230, so `v752` unless another push came first). Once.
- [ ] **Step 4: Run every check**, in this order, and keep the output:
  - `npm test` → `# fail 0`
  - `node src/content/courses/validate.js` → its ok line, exit 0
  - `node e2e/micro.mjs` → all `ok`
  - `node e2e/look.mjs` → all `ok`
- [ ] **Step 5: Commit** `git add sw.js docs/superpowers/plans/model-ledger.md && git commit -m "Flashcards: cache bump"`, then `bash scripts/shellcheck.sh` → `shell ok` (it reads HEAD, so it runs after the commit).
- [ ] **Step 6: Final review (opus)** with the Review Focus list, the Decisions table (D1 to D11), the Accepted edges and the Global Constraints as its brief. It must confirm by reading code and running tests: the three XP paths (first run, repeat series, replay) cannot pay a card twice; `again` never leaves `cleanAgain`'s shape on load, merge and write; nothing outside `reelMode` changed behaviour; no stored or typed string reaches `innerHTML`; reduced motion sets no flip timer.
- [ ] **Step 7: Hand over.** Report to the integrator: the four check outputs, the screenshot folder, the new `CACHE` value, and the open items for Merijn below. Only now, with Step 4 green and Step 6 passed, the integrator merges `flashcards` into `claude/improvisation-practice-game-voon91` (a fast-forward after Step 3's merge; if the working branch moved again, repeat Steps 3 to 5 first), runs the pre-push checks from `CLAUDE.md` on the merged tip and pushes; builders do not. After the push, the live test is on `eng.gridbasics` → "Balans en frequentie" on a phone: one wrong answer, one flip, the series, a reload in the series.

## Decisions made in this plan that Merijn may overrule

Two earlier items are no longer here: leaving a micro lesson halfway (now D10) and fill-in-the-word and number questions (now D11) were answered by Merijn on 21 Dec.

1. The lighter end screen applies to the pilot module only (D6); other modules keep today's end screen until the deck rolls out.
2. After a reload in the repeat series the header counts what is left ("kaart 1 van 1"), not the original total (D7).
3. A card revealed with "Laat het antwoord zien" in the repeat series counts as settled without XP and does not come back again.
4. The open card's answer field takes at most 600 characters; nothing typed is kept.
5. A done micro lesson's question card, reopened before the lesson is passed, is free practice: no lock, no XP, nothing stored.
6. The live line for a wrong "Controleer" is new copy: "Niet goed. Pas je antwoord aan en controleer opnieuw."
7. The trail's "kaart k van n" does not count the repeat card (review I7).

## Review response

Plan review of 21 Dec (`.superpowers/sdd/2026-12-21-deck/flashcards/plan-review.md`): 8 Important, 16 Minor, 2 owner questions. Each finding was checked against the code at 44ca230 before it was taken over.

| Finding | Where it is handled |
|---|---|
| Q1, Q2 (owner) | D10, D11; Global Constraints (XP, Accepted edge a); tests in Task 12 (left halfway) and Task 11 test 5 (gap and number) |
| I1 clamp | Task 5 Step 3 |
| I2 fake DOM | Global Constraints "The fake DOM"; Task 8 (`flipTo`, `autoGrow`, `selectAll`), Task 9 (`selectAll`), Task 10 tests 2, 11, 12, Task 11 (`num`), Task 12 helpers |
| I3 test file | Task 9: `tests/quizkinds.test.js` (new) |
| I4 fixtures | Task 12 (7 XP), Task 17 helpers `seriesApp`, `passedApp`, `openPart4`, Task 18 (`+7 XP`) |
| I5 focus ring | Task 7 CSS and test |
| I6 hint on check kinds | Task 11 Produces and test 9 |
| I7 trail total | Task 6 (`trailModel`, `tests/lessontrail.test.js`), Task 16 |
| I8 feature branch | Global Constraints "Process", Task 21 Steps 3 and 7 |
| M1, M2, M3 helper names | Tasks 16, 18, 8 |
| M4 | Task 13 Step 1 |
| M5 | Task 21 Step 3 |
| M6 `earlierOf` | Task 16 (extracted), Task 17 (used) |
| M7 | Task 17 `pool()` and test 9 |
| M8 | Task 11 Series and test 11 |
| M9 | Task 18 `doneView` and the live-line assertion |
| M10 | Task 12 (`.part-live`, the cue in `partAnswered`) |
| M11 | Task 2 Step 3 |
| M12 | Accepted edges (c) and (d) |
| M13 | Task 18 CSS rule and test |
| M14 | Task 10 (`KIND_LABEL` exported) |
| M15 | Task 10 Produces and test 13 |
| M16 | Task 15 tests 5 and 6, Task 12 (badge or goal strip), Task 8 `onShown({ focused })` with Task 10 test 2b |
| Brief answer 4 (grep on `lesson.js`) | Task 21 Step 1 |

Where this plan differs from the review's proposed fix (no finding was declined):

- **I4, the replay fixtures.** The review says tests 5 and 6 of Task 17 can use "all four parts done" and that no test then needs a kind body. A passed lesson opens at the top, and its parts 2 and 3 hold all, order and gap questions behind gated cards. The tests therefore enter at part 4 through its trail stop (`openPart4`), which is a button for a done stop (`lessontrail.js`).
- **I4, also.** The review's helper is named `seriesFixture` / `toAgain`; the plan splits it into `seriesMod`, `seriesApp`, `toQuiz` so the same module serves the passed-lesson tests.
- **I2, `select()`.** The review lists the missing `select()` but gives no fix for Task 11's number field; the plan adds a guarded `selectAll` in Task 8 and uses it in Tasks 9 and 11.
- **M7.** Instead of stripping `guess` from series cards, `pool()` is built without `guesses`, which gives the same plain card with one rule less.
- **M10.** The review suggests writing `partDoneLive` to the flash quiz's `.fc-live`. That region is rewritten 375 ms later by the last card's flip ("Goed. +2 XP"), which would swallow the line; the plan gives the question card its own `.part-live`.
- **M16, third item.** Done through `onShown({ focused })` rather than a second query of `document.activeElement` after the flip.
- **Found while checking, not in the review.** (1) After Task 6 the last question card is followed by the `again` card, so `partAnswered`'s strip test `cards[i + 1].kind !== 'done'` would hang the last part's strip on a card that is usually skipped; Task 6 Step 3 excludes `again` too. (2) The guess card must unlock at the pick and its `ctl.next()` must not hold a forward key during the flip, or every existing test that taps a guess and pages at once breaks; Task 15 says so and test 6 pins it.
- **Not taken up (optional in the review).** Moving Task 19 Step 1 to right after Task 14 to shorten the red e2e window: with the feature branch (I8) the window costs nothing, and the repair is easier once Tasks 15 to 18 have settled the DOM.
