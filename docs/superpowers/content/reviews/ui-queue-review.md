# Review: ui-queue (6d007d23e..a96ca1296)

23 December 2026. Base ab6b22c73. Verdict: **good to merge with the repair below**. Nothing blocks. Three faults a learner
can meet, two of them older than this branch, and small ones. Everything was checked in a real Chromium on copies in the
scratch folder; the worktree is untouched.

## Findings

### Middle

1. **A lesson ends scrolled down** (`done()` in `src/ui/lesson.js`; older than the branch, but it matters more now). Finish a
   non-reel lesson from the bottom of the answers: at 390x700 the end screen opens at scrollY 303 with its top 238 px above the
   screen; at 320x700 it was 246 and 314 px in two lessons. The painting and the title are out of sight, and
   `land()` gives focus to something off screen (`preventScroll`). Repair: scroll to the top in `done()`.
2. **What takes focus has no name.** `land()` focuses a plain `<section>` with no label, so a screen reader may say nothing useful
   on arrival (seen in the DOM; no screen reader was run). Repair: `aria-label` is the end's title, else the question, else
   "Microles 2 van 5: ..." (the lesson title in an unsplit lesson). Focus stays on the card. The reel's cards have no name
   either; not touched here.
3. **The film fault the builder left is real** (`filmStep` in `src/ui/film.js`, older than the branch). Open film A while its page
   loads slowly, close it, open film B: when A arrives it calls `filmFrame`, that calls `closeFilms()`, and B loses its voice
   bridge (measured: B's message listener is removed). Only for films without a video in the manifest, or when the manifest
   cannot load (offline). Repair: one line, `if (!box.isConnected) return;`, with a test that fails without it.

### Low

4. **The 16 px bleed is wrong in a film card.** On phones `.card.film-card` has no padding, so a picture there runs 16 px past the
   card on both sides, to the screen edge (no sideways page scroll). No lesson has a picture in a film card today. Repair:
   the rule leaves film cards out; the text there is still 11.86 px at 320 px.
5. **The bleed misses a picture directly in a reel card** (`.reel-card` is not a `.card`): 10.46 px at 320 px, 9.8 px in the sideways
   deck. Not reachable today (the one reel module has no pictures), but it is as soon as the reel is switched on for
   another module. Repair: same rule, `.reel-card` added: 11.78 and 11.12 px, no overflow.
6. **Settings says the wrong thing in a private window without the object**: "opslaan op dit apparaat lukt niet (TypeError)". It should
   be "Offline gebruiken kan niet in deze browser". Repair: one line in `src/core/version.js`, with a test.
7. Older, left alone: a few broken words run up to 4.2 px over a cell line (`pm.scaled.piplanning.board`,
   `pm.measure.plan.table`, `pm.scaled.less.teams`, the head of `eng.switchgear.installations.airgas`, which this branch
   improves from 4.5 to 2.3 px).

## The questions

**Focus.** Walked `pm.approach.toolfamilies`, `speak.voice.pace` and `eng.machining.processes` from the guess to the end, with touch:
guess, guess after a pick, reading, example, voice part, film part, quiz, finish moment, end. Also the level opener of
`pm.run.steerco`, "Terug" twice, and the first screens of the unsplit `pm.perform.tree`. Focus lands on the new card every time, on the first
draw it stays on the title, no ring shows, and except for finding 1 the page stays at 0. The card is no input, so it asks for no keyboard. A number
question still takes focus itself after `land()` (as before). The level-up screen exists only for reel modules, which do
not use `land()`: read in the code, not played.

**Tables.** All 290 non-chart drawings (145 pictures, two languages; 156 are tables) drawn before and after with the app's
font. 16 tables change (15 Dutch, 1 English), at every width, since the drawing scales:
`eng.lines.sensors.table`, `eng.maintenance.strategies.four` (nl, en), `eng.moulding.clamp.presses`,
`eng.moulding.scientific.studies`, `eng.switchgear.installations.airgas`, `pm.analyse.choose.matrix`, `pm.analyse.split.pareto`,
`pm.approach.families.map`, `pm.approach.toolfamilies.map`, `pm.approach.choose.map`, `pm.close.acceptance.page`,
`pm.close.closeout.retention`, `pm.devops.fourkeys.plant`, `pm.scaled.wsjf.scores`, `pm.scaled.budgets.guardrails`.
None gets worse to read. Four get shorter, two get taller (toolfamilies 589 to 646, guardrails 300 to 338), 10 keep their height. Broken row heads become
whole ("Toestandsafhankelijk", "leverbetrouwbaarheid", "Investeringshorizons"), and "Samenwerkingsbord" no longer runs 10.5 px
over its neighbour. "leverbetrouwbaarheid" now ends half a pixel before the line: tight, not over it.

**Bleed.** All pictures and charts placed in every sort of card at 300, 320, 349, 350 and 360 px: no sideways scroll of the page. At 320 px
the smallest text in a normal card is 11.78 px. At 300 px it is 10.95.

**Service worker.** Real browser, object missing and object throwing: the old code does not start, the branch does. With a worker: a
new version during a lesson waits and the page reloads on home; on home it reloads at once.

**Merge with security-hold (f2d42e950).** One conflict, this block. The proposed resolution is right: that branch's whole block with
`if (swContainer() && location.protocol !== 'file:') {`. Built in a scratch merge: 105 tests of swboot, sw, swupdate, swrescue, shell,
lazycsp and shareddevice pass, all three cases start, and both update paths work. One thing for that branch:
`src/core/swrescue.js` reads `navigator.serviceWorker` unguarded in its timer, so a browser that throws logs one uncaught
"blocked" error two seconds after the start. Harmless (the app has started); a try around it would silence it. The first
version of the repair (before findings 4 and 6 were added) applied cleanly on the merge.

**Segmented.** Settings and the welcome in the real app at 320, 360, 390, 768 and 1280 px, text 100 and 150 percent (the app's sizes are px, so the size
tokens were scaled), both languages. At 100 percent nothing changes. At 150 percent Settings went 44 px over at 320 and 4 px at 360;
now 0. The goal and theme rows go to two lines there. The two switches in a round and a conversation and the speed row were only
tried as loose copies.

**English note.** Compared over all modules: only "Notulen" changes ("The minutes" to "minutes").

**Tests that match CSS text.** Two (`layout.test.js`, `picture.test.js`). They guard against deletion, not against a wrong result: finding 4 passed
them. Worth adding to `e2e/look.mjs`, which already opens 320x640: (a) Settings with the `--text-*` tokens at 150 percent, no sideways
scroll; (b) a picture lesson, for example `pm.approach.toolfamilies` part 2: smallest text 11 px or more and the drawing inside its card; (c) scrollY 0
at the end of a non-reel lesson.

**With the repair applied on the tip.** 15 touched and related test files: 378 tests, 376 pass, 2 skipped, 0 fail. `e2e/look.mjs`: 51 ok, exit 0.
`e2e/micro.mjs`: 34 ok, exit 0.

## Not checked

A real screen reader, iOS Safari, a real phone keyboard, Android's own text scaling, the full `npm test` and the smoke suite.
A smoke run of another session was going while part of the browser checks ran; the checks after that waited for it.

## Repair (on a96ca1296)

```diff
diff --git a/src/core/version.js b/src/core/version.js
index a31a1e2c2..f6cf4785e 100644
--- a/src/core/version.js
+++ b/src/core/version.js
@@ -23,6 +23,7 @@ export async function offlineState({ nav, cachesApi, swReg, swError }) {
   try {
     if (!('serviceWorker' in nav)) return { id: 'unsupported' };
     const sw = nav.serviceWorker; // throws SecurityError when the browser blocks site storage
+    if (!sw) return { id: 'unsupported' }; // there in name only: some private windows
     if (!cachesApi) return { id: 'storage', name: 'NotSupportedError' };
     const stored = await shellReady(cachesApi);
     if (stored && sw.controller) return { id: 'ready' };
diff --git a/src/ui/film.js b/src/ui/film.js
index 1e2755566..4353c1ad2 100644
--- a/src/ui/film.js
+++ b/src/ui/film.js
@@ -290,6 +290,7 @@ export function filmStep(app, lesson, level, { text, onSeen = () => {} } = {}) {
   const theme = figureTheme(app.state.settings.theme, typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches);
   const src = filmSrc(film.id, theme, lang, { level, scene: film.scene, muted: mutedPref.read() });
   Promise.all([loadManifest(), loadText(src.slice(0, src.indexOf('?')))]).then(([manifest, html]) => {
+    if (!box.isConnected) return; // closed or left while it loaded: a film opened since keeps playing
     const data = filmDataOf(html);
     const script = readAlong(data, lang);
     if (script.length) {
diff --git a/src/ui/lesson.js b/src/ui/lesson.js
index 465d05c46..ee92ba459 100644
--- a/src/ui/lesson.js
+++ b/src/ui/lesson.js
@@ -305,6 +305,9 @@ export function renderLesson(app, params, root) {
     function land() {
       const card = main.querySelector('.lesson-done') || main.querySelector('.card'); // the end screen holds cards of its own
       if (!card || typeof card.focus !== 'function') return;
+      // Its name, or a screen reader has nothing to say on arriving: the end's title, the question, else the micro lesson.
+      const own = card.querySelector('.view-title') || card.querySelector('.quiz-q');
+      card.setAttribute('aria-label', own ? own.textContent : parts ? t('partOfTitle', pi + 1, parts.length, parts[pi].title) : lesson.title);
       card.setAttribute('tabindex', '-1');
       card.focus({ preventScroll: true });
     }
@@ -1011,7 +1014,7 @@ export function renderLesson(app, params, root) {
     // The end of a lesson is the view (look Task 5): the mountain, the gist, one button on.
     // The celebration's own Ken figure gives way to the wolf in the picture (one Ken, one bubble
     // at most); a medal's bubble stays. Plan, guess, explain back, situation and say-it sit behind More.
-    function done(res) { main.replaceChildren(doneView(res)); land(); }
+    function done(res) { main.replaceChildren(doneView(res)); window.scrollTo(0, 0); land(); } // the answers were scrolled down
     function doneView(res, run = null) {
       finished = true;
       const minimal = reelMode && run !== null; // the deck's lighter end screen: the run's XP, one medal line at most
diff --git a/styles.css b/styles.css
index 726b96e75..a3d210ff0 100644
--- a/styles.css
+++ b/styles.css
@@ -1757,9 +1757,9 @@ button.order-slot.locked { cursor: default; opacity: 0.75; }
 
 /* v18 G1: lesson pictures (src/ui/picture.js). Every colour is a token, so light and dark both work. */
 .picture { margin: 16px 0 4px; }
-/* On the smallest phones a card's picture runs to the card's edges, so its text stays 11 px or more (a chart has its
-   own rule further down). */
-@media (max-width: 349px) { .card .picture:not(.chart) { margin-left: -16px; margin-right: -16px; } }
+/* On the smallest phones a card's picture runs to the card's edges, so its text stays 11 px or more (a film card has
+   no padding to run over, a chart has its own rule further down). */
+@media (max-width: 349px) { .card:not(.film-card) .picture:not(.chart), .reel-card .picture:not(.chart) { margin-left: -16px; margin-right: -16px; } }
 .pic-svg { display: block; width: 100%; max-width: 440px; height: auto; margin: 0 auto; }
 .pic-box { stroke: color-mix(in srgb, var(--muted) 45%, var(--card)); stroke-width: 1; fill: var(--card); }
 .pic-head { fill: var(--primary); }
diff --git a/tests/filmclose.test.js b/tests/filmclose.test.js
new file mode 100644
index 000000000..8e7803f4a
--- /dev/null
+++ b/tests/filmclose.test.js
@@ -0,0 +1,42 @@
+// A film closed while it still loads stays closed: what arrives later opens no frame and does not stop the film
+// opened since (src/ui/film.js keeps one open film, and a new frame closes it).
+import { test } from 'node:test';
+import assert from 'node:assert/strict';
+import { installFakeDom } from './fixtures/fakedom.js';
+
+installFakeDom();
+const listeners = new Set();
+window.addEventListener = (type, fn) => { if (type === 'message') listeners.add(fn); };
+window.removeEventListener = (type, fn) => { listeners.delete(fn); };
+const page = '<script type="application/json" id="film-data">{"scenes":[]}</script>';
+const waiting = {};
+globalThis.fetch = (url) => (url.endsWith('manifest.json') ? Promise.resolve({ ok: true, json: async () => ({ films: {} }) })
+  : new Promise((r) => { waiting[/films\/(.+)\.html/.exec(url)[1]] = () => r({ ok: true, text: async () => page }); }));
+const { filmButton } = await import('../src/ui/film.js');
+const settle = () => new Promise((r) => setTimeout(r, 5));
+
+test('a film closed while it loads does not stop the film opened since', async () => {
+  const root = document.createElement('main');
+  // the fake DOM calls every node connected: here a node is, while it is under root
+  const proto = Object.getPrototypeOf(Object.getPrototypeOf(root));
+  const was = Object.getOwnPropertyDescriptor(proto, 'isConnected');
+  Object.defineProperty(proto, 'isConnected', { configurable: true, get() { let n = this; while (n && n !== root) n = n.parentNode; return n === root; } });
+  try {
+    const app = { t: (k) => k, lang: 'nl', state: { settings: {} } };
+    const [a, b] = ['pm.x.a', 'pm.x.b'].map((id) => filmButton(app, id, null, { video: true }));
+    root.append(a, b);
+    const tap = (wrap) => wrap.querySelector('.film-btn').onclick();
+    tap(a); // opens
+    tap(a); // closes before anything came
+    tap(b);
+    waiting['pm.x.b']();
+    await settle();
+    assert.ok(b.querySelector('.film-frame'), 'the second film plays');
+    const [bridge] = listeners;
+    assert.ok(bridge);
+    waiting['pm.x.a']();
+    await settle();
+    assert.ok(listeners.has(bridge), 'the second film is still answered');
+    assert.equal(listeners.size, 1, 'the closed film opened no frame');
+  } finally { Object.defineProperty(proto, 'isConnected', was); }
+});
diff --git a/tests/microlesson.test.js b/tests/microlesson.test.js
index 2bd94d92a..c496fa87d 100644
--- a/tests/microlesson.test.js
+++ b/tests/microlesson.test.js
@@ -357,6 +357,9 @@ const trackFocus = () => {
 
 test('after Verder the new step takes focus, through the questions to the lesson end; opening takes none', async () => {
   const restore = trackFocus();
+  const scrolls = [];
+  const scrollTo = window.scrollTo;
+  window.scrollTo = (...at) => { scrolls.push(at); };
   try {
     const { app } = fakeApp(withParts(done('push', 'kwh', 'ledger')));
     const root = document.createElement('div');
@@ -369,6 +372,7 @@ test('after Verder the new step takes focus, through the questions to the lesson
       // a tap on an answer redraws inside the quiz; only the steps the lesson draws are counted
       const answering = !!root.querySelector('.quiz-card') || !!root.querySelector('.quiz-review');
       document.activeElement = null;
+      scrolls.length = 0;
       const num = root.querySelector('.quiz-num'); // the guess back, a number
       if (num) { num.value = String(all.find((x) => x.q === root.querySelector('.quiz-q').textContent).number); primary(root).click(); }
       else if (root.querySelector('.kind-order')) {
@@ -390,8 +394,11 @@ test('after Verder the new step takes focus, through the questions to the lesson
       seen.add(card().className);
       assert.equal(document.activeElement, card(), `focus is on ${card().className}`);
       assert.equal(card().getAttribute('tabindex'), '-1');
+      if (!card().classList.contains('part-finish')) assert.ok(card().getAttribute('aria-label'), `a screen reader hears a name on ${card().className}`);
     }
     assert.ok(root.querySelector('.lesson-done'));
+    assert.equal(root.querySelector('.lesson-done').getAttribute('aria-label'), root.querySelector('.view-title').textContent);
+    assert.deepEqual(scrolls.at(-1), [0, 0], 'the end opens at its top, not where the answers were scrolled to');
     assert.ok(seen.size >= 3, [...seen].join(' | '));
-  } finally { restore(); }
+  } finally { restore(); window.scrollTo = scrollTo; }
 });
diff --git a/tests/picture.test.js b/tests/picture.test.js
index 24d05df30..e79fa47f9 100644
--- a/tests/picture.test.js
+++ b/tests/picture.test.js
@@ -187,5 +187,5 @@ test('a very long word in a table\'s row head widens that column; a short one le
 
 test('on the smallest phones a picture runs to its card\'s edges, so its text stays 11 px', () => {
   const sheet = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
-  assert.match(sheet, /@media \(max-width: 349px\) \{ \.card \.picture:not\(\.chart\) \{ margin-left: -16px; margin-right: -16px; \} \}/);
+  assert.match(sheet, /@media \(max-width: 349px\) \{ \.card:not\(\.film-card\) \.picture:not\(\.chart\), \.reel-card \.picture:not\(\.chart\) \{ margin-left: -16px; margin-right: -16px; \} \}/);
 });
diff --git a/tests/versionline.test.js b/tests/versionline.test.js
index 8546107dd..d54c20a3b 100644
--- a/tests/versionline.test.js
+++ b/tests/versionline.test.js
@@ -49,6 +49,7 @@ test('offline state: ready, not ready, installing and the refusals', async () =>
   assert.deepEqual(await state({ nav: nav(null, { installing: {} }) }), { id: 'installing' });
   assert.deepEqual(await state({ cachesApi: cachesWith([]), nav: nav({}, { waiting: {} }) }), { id: 'installing' });
   assert.deepEqual(await state({ nav: {} }), { id: 'unsupported' });
+  assert.deepEqual(await state({ nav: { serviceWorker: undefined } }), { id: 'unsupported' }, 'a private window has it in name only');
   assert.deepEqual(await state({ cachesApi: { match: async () => { throw boom('SecurityError'); } } }), { id: 'storage', name: 'SecurityError' });
   assert.deepEqual(await state({ cachesApi: undefined }), { id: 'storage', name: 'NotSupportedError' });
   assert.deepEqual(await state({ nav: nav(null), swError: 'SecurityError' }), { id: 'failed', name: 'SecurityError' });
```
