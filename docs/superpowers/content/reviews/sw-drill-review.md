# Review: a lesson part that starts a speaking drill (branch sw-drill)

23 Dec 2026. Commits 3bb3f81fd to 10873075b, against 57415ce84, also merged onto the development branch 309ebc965 (v789). The builder's work was not touched; the fixes are in the diff at the end.

**Verdict: go, after the diff below.** Every way out of the round leads back to the lesson, nothing is saved twice and nothing is lost. No blockers. Three important points, all fixed in the diff.

## Findings

### Important

1. **speak.voice loses "Leg het hardop uit"** (`src/ui/drillround.js:30`, `src/core/course.js:572`, `src/app.js:148`, `src/ui/lesson.js:1076`, `src/ui/situation.js:143`). All sixteen live voice lessons have their own `sayIt` text and no drill, so the button goes from the done card and the situation screen, and the course home no longer suggests it. See answer 4. Fix: a lesson with a drill gets the drill, a lesson without one keeps its own text. `meta.drills` in the index is then not needed and goes.
2. **A drill part and the deck exclude each other** (`src/content/courses/validate.js:308`, `src/core/reel.js`). With deck-all, `reelOn` is true for every module with parts, so the validator refuses every drill of speak.words. See answer 6. Fix: a drill card in the reel.
3. **The wiring in `src/app.js` has no test.** Removing `routeLeave`, `watchBack`, `resumeAtBoot`, the reset of `lessonRound` or the Speaking branch in `startSayIt` leaves the unit tests I ran green (list under answer 9). Fix: a browser section in `e2e/micro.mjs`, which the smoke run also picks up.

### Minor

4. **An old round pulls him back later** (`src/app.js:507`, `src/ui/drillround.js:70`). He leaves a round by opening a shared link, finishes there, goes home, does the daily session and closes the app. The next start within 6 hours opens the old lesson instead of home. Seen in Chromium. The same follows when the lesson does not load. Fix: reaching home clears `pending`; what was done stays.
5. **A second start before `history.back()` has landed is broken off** (`src/ui/drillround.js:14-15`). The old entry is still there, no new one is pushed, and the late `popstate` throws him out of the new round, back to the lesson. Seen in Chromium with two clicks in one task; by hand it takes a very quick second tap. No loop and nothing lost. Fix: `app.drillDropping` marks our own back.

### Notes, no change

- After a forward press the lesson sits on the extra history entry, so one later back press does nothing. Harmless.
- Two quick backs leave the app, as two backs from a lesson should. The next start is normal.
- A reload on the feedback screen loses that round, as with every normal round. The lesson opens with the drill not done.
- `CACHE` and `VERSION` are not bumped on the branch: that is for the integrator.

## The questions

**1. Ways out.** Chromium, 360 px, on the merge with v789: cross, back, forward, back again after forward, two quick backs, reload in the round and on feedback, 5 and 7 hours later, link, daily session, update waiting, too short, "again" and then back. All right except points 4 and 5. An ordinary round and the daily session end on home. With an update waiting he returns to the lesson; the reload comes when he goes home. The 5 and 7 hours were made by moving the time in storage. The feedback screen was opened with a made transcript, not by speaking.

**2. Progress.** Next saves once, back on feedback saves once, broken off or too short saves nothing. The entry goes through the same `applyRound` as any round, so streak, XP, bests and "seen" are the same. Guesses and done parts stay. `ui` is device only (`LOCAL_ONLY` in `sync.js`), so nothing new syncs, except that the lesson gets its existing `sayIt` mark. Damaged records (a number, a list, `__proto__`, an unknown part, HTML in a guess) were harmless; the guess was shown as text. Shared phone, by reading the code: "Begin met alleen mijn voortgang" and erase start from `defaultState()`, so the visit goes; a kept copy holds no `ui`; the page loads again, so `lessonRound` goes too. After "Voeg toe" the visit stays, like the rest of `ui`. A restored backup brings its own `ui`; `pending` is normally false in it, because a backup is made in Settings.

**3. Retaking a passed part.** Right. It is a review without XP, the button "Doe de oefening nog eens" is there, and the deck treats voice cards of a done part the same way. The step screen of voice parts is the stricter one. Now covered by a test.

**4. The old button in speak.voice: keep it.** He loses a lesson-specific spoken round with XP and feedback, plus the suggestion on the course home. About half of the texts are real voice exercises (three decisions with a falling ending, one sentence with three stresses). After this change those texts would show nowhere. Marks and history already earned stay either way.

**5. Cost at the start.** The validator costs no extra request: the prompts, `share.js`, `lesson.js` and `reel.js` were already loaded by `app.js`. The start goes from 141 to 143 files (`lessondrill.js`, `drillround.js`), +15 kB raw, +5 kB gzip, and both are needed. So nothing has to be avoided. What does cost is older: `subjectmap.js` loads the whole validator for one function, `pathBox`; moving that function to a small file is the smallest cut, but `testgen.js` imports the validator as well, so check that path first. Not in this diff. **app-size: yes, it collides**, by its own test. Add to `index.html`:

```html
  <link rel="modulepreload" href="src/core/lessondrill.js">
  <link rel="modulepreload" href="src/ui/drillround.js">
```

Checked: these two are the only difference in that list.

**6. The deck.** Possible at small cost, and in the diff: a card kind `drill`, locked until the round or "Ik heb het hardop gezegd", and the way back opens the reel on that card. The refusal in the validator goes. Speaking modules can stay in the deck. Order: this diff on sw-drill, then deck-all; they merge without conflict (deck-all at 177e3fbe0) and all unit tests pass. The drill card itself was tested in the fake DOM only, not in a browser: look at it once at 360 px before the deck goes live. Without the diff, `speak.words` has to be in `DECK_OFF`.

**7. Merge with sw-reply.** Two conflicts, both resolved; `i18n.js` and the lesson screen merge by themselves.

- `styles.css`: both sides add at the end. Keep both blocks. The development branch adds `.account-choice` there too: keep all three.
- `validate.js`, `checkVoiceModule`: keep the line count of sw-reply first, for every module, then the subject check of sw-drill:

```js
  const errs = [];
  // In every module: a reply part has as many lines in en as in nl.
  const counts = …            // the four lines of sw-reply, unchanged
  for (const [id, n] of counts(en)) if (…) errs.push(…);
  if (meta.subject !== 'speak') return errs;   // sw-drill; the line with 'speak.voice' goes
```

Separately, sw-reply and deck-all conflict in `src/ui/voicepart.js`. That is not from this branch and is not resolved here.

**8. Look.** 360 px, light and dark: no sideways scroll, both buttons 55 px high, focus on the card after a step and after "Ik heb het hardop gezegd". No stored text through innerHTML: `h()` makes text nodes.

**9. Do the tests fail when a rule is broken?** 17 rules broken one at a time on the original branch, against its three new test files, `progresskeep` and `swshell`: 8 caught, 9 missed. Missed: the five in `app.js` (point 3); `back: false` of a "Say it" round; the renewed time after a long round; the guesses put back in the lesson; the open way on for a passed part. The diff adds tests for all nine. The last four were broken again with the diff in place and are now caught, as are the diff's own new rules. The five in `app.js` are covered by the browser section; I did not break those again.

## What ran

| What | Result |
|---|---|
| sw-drill as built: `npm test`, `validate.js` | 2662 tests, 0 fail, 2 skipped; passed |
| sw-drill with the diff | 2666, 0 fail, 2 skipped; passed |
| v789 + sw-drill + sw-reply, without and with the diff | 2835 and 2839, 0 fail, 2 skipped; passed |
| v789 + sw-drill + diff + deck-all | 2835, 0 fail, 2 skipped; passed |
| `node e2e/micro.mjs`, all sections, v789 + sw-drill + sw-reply + diff | passed |
| New browser section on sw-drill with the diff | passed |
| Own script for the ways out, before the diff | points 4 and 5 seen; the third failure was my script reading a page that two backs had just left |
| The same script with the diff | 58 of 58 checks |

## Not checked

- A real Samsung phone, the installed app, real speech recognition and Android's own back gesture.
- **The drill card in the deck, in a browser.** My script did not get past the lesson trail and the second try did not get a browser turn. Run on the merge with deck-all: `MICRO_ONLY='a drill in' node e2e/micro.mjs`; it starts on the drill card. Then one look at 360 px, light and dark.
- The shared phone in a browser with two accounts; read in the code only.
- An update cut off halfway, so that the two new files are missing.
- `scripts/shellcheck.sh` (it checks a commit).

## The fixes

Apply on sw-drill (10873075b) with `git apply`.

```diff
diff --git a/e2e/micro.mjs b/e2e/micro.mjs
index f85f2e497..5f84de705 100644
--- a/e2e/micro.mjs
+++ b/e2e/micro.mjs
@@ -68,6 +68,61 @@ async function playPart(page) {
   throw new Error('part did not finish');
 }
 
+// A lesson part that starts a drill, through the real app: every way out of the round leads back to the lesson, an
+// ordinary round still ends on home, a reload reopens the lesson, a finished round counts once. The drill sits in the
+// first part of speak.voice.pace here (served from memory), so the module loads after a reload too.
+const drillSection = async ({ browser, server }) => {
+  const errors = [];
+  const check = (ok, msg) => { if (!ok) errors.push(`drill: ${msg}`); };
+  for (const l of ['nl', 'en']) {
+    const file = `src/content/courses/speak/voice.${l}.js`;
+    const src = fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').replace('export default', 'const M =');
+    server.fake(`/${file}`, `${src}\nconst P = M.lessons[0].parts[0]; delete P.voice; P.drill = { id: 'real', promptId: 'work:w01' };\nexport default M;`);
+  }
+  const ctx = await browser.newContext({ viewport: { width: 360, height: 720 }, serviceWorkers: 'block' });
+  try {
+    await ctx.addInitScript(`try { if (!localStorage.getItem('spraakwater:v1')) localStorage.setItem('spraakwater:v1', JSON.stringify({ onboarded: true, ui: { subject: 'speak', drillVisit: { subject: 'speak', moduleId: 'speak.voice', lessonId: 'speak.voice.pace', partId: 'words', guesses: ['x'], done: false, pending: true, ts: Date.now() } }, settings: { lang: 'nl' } })); } catch {}`);
+    const page = await ctx.newPage();
+    page.on('pageerror', (e) => errors.push(`drill: ${e.message}`));
+    const ready = () => page.waitForFunction(() => window.__app);
+    const screen = () => page.evaluate(() => document.getElementById('app').dataset.screen);
+    const rounds = () => page.evaluate(() => window.__app.state.history.length);
+    const start = page.locator('.drill-start');
+    const cross = page.locator('.round-top .icon-btn');
+    const open = async () => { await start.click(); await page.locator('.intro-card').waitFor(); };
+    const say = () => page.evaluate(async () => {
+      const { drillPrompt } = await import('/src/core/lessondrill.js');
+      window.__app.go('feedback', { prompt: drillPrompt({ id: 'real', promptId: 'work:w01' }, window.__app.content), transcript: 'een twee drie vier vijf zes zeven acht', durationS: 20, targetS: 60, mode: 'type', audio: null });
+    });
+    await page.goto(server.base);
+    await start.waitFor(); // a round left halfway: the start opens its lesson
+    await noOverflow(page, 'drill card', check);
+    await open(); await cross.click(); await start.waitFor();
+    await open(); await page.goBack(); await start.waitFor();
+    await open(); await page.reload(); await ready(); await start.waitFor();
+    check(await rounds() === 0, 'a round broken off is not saved');
+    await open(); await say(); await page.goBack(); await page.locator('.drill-done').waitFor();
+    check(await rounds() === 1, 'a finished round counts once');
+    await page.evaluate(() => window.__app.go('home'));
+    await page.evaluate(() => window.__app.startDrill('real'));
+    await cross.click();
+    check(await screen() === 'home', 'an ordinary round ends on home');
+    // left through a shared link, then home: the next start stays home
+    await page.evaluate(() => { const s = window.__app.state; window.__app.setState({ ...s, ui: { ...s.ui, drillVisit: { ...s.ui.drillVisit, pending: true, ts: Date.now() } } }); });
+    await page.goto(`${server.base}?c=real.work:w02.nl`); await ready(); await cross.click();
+    await page.reload(); await ready(); await page.waitForTimeout(300);
+    check(await screen() === 'home', 'after a link and home the next start is home');
+    // speak.voice without a drill keeps its own "Say it" text
+    await page.evaluate(() => window.__app.startSayIt('speak', 'speak.voice', 'speak.voice.pause'));
+    await page.locator('.intro-card').waitFor();
+    check(await screen() === 'round', 'speak.voice keeps "Explain it out loud"');
+  } catch (e) { check(false, e.message.split('\n')[0]); } finally {
+    await ctx.close();
+    for (const l of ['nl', 'en']) { const file = `src/content/courses/speak/voice.${l}.js`; server.fake(`/${file}`, fs.readFileSync(new URL(`../${file}`, import.meta.url))); }
+  }
+  return errors;
+};
+
 const widthSection = (width) => async ({ browser, server, out }) => {
   const errors = [];
   const check = (ok, msg) => { if (!ok) errors.push(msg); };
@@ -1127,6 +1182,7 @@ const endExtrasSection = (width) => async ({ browser, server, out }) => {
 };
 
 export const microSections = [
+  { name: 'a drill in a lesson: every way out of the round, a reload, a link', run: drillSection },
   ...[320, 360, 390].map((w) => ({ name: `micro lessons at ${w} px: split lesson, finish moment, reload resumes`, run: widthSection(w) })),
   ...[320, 390].map((w) => ({ name: `the last read screen of a split lesson at ${w} px: said line and figure after an example or a film`, run: endExtrasSection(w) })),
   { name: 'micro lessons: reduced motion shows the finish moment settled', run: reducedSection },
diff --git a/src/app.js b/src/app.js
index 7847b91b1..d8402df68 100644
--- a/src/app.js
+++ b/src/app.js
@@ -46,7 +46,7 @@ import { renderApply } from './ui/apply.js';
 import { renderListenback } from './ui/listenback.js';
 import { renderModule } from './ui/modulescreen.js';
 import { renderBadges } from './ui/badges.js';
-import { routeLeave, inRound, watchBack, resumeAtBoot, startSayItDrill } from './ui/drillround.js';
+import { routeLeave, inRound, stayHome, watchBack, resumeAtBoot, startSayItDrill } from './ui/drillround.js';
 
 const SCREENS = {
   home: renderHome,
@@ -145,7 +145,7 @@ export const app = {
     return this.openModule(subject, moduleId).then((mod) => {
       const l = mod.lessons.find((x) => x.id === lessonId);
       if (!l) { this.go('home'); return true; }
-      if (subject === 'speak') return startSayItDrill(this, moduleId, l); // the drill of the lesson, not its sayIt text
+      if (subject === 'speak' && startSayItDrill(this, l)) return true; // the drill of the lesson, not its sayIt text
       this.session = null;
       this.go('round', {
         prompt: { id: `course:${lessonId}`, drill: 'explain', body: l.sayIt, extra: { course: { subject, lessonId, terms: l.terms.map((x) => x.term) } }, seenIds: [] },
@@ -380,6 +380,7 @@ export const app = {
       try { cleanup(); } catch { /* ignore */ }
     }
     cleanup = null;
+    if (screen === 'home') stayHome(this);
     if (!inRound(screen)) this.lessonRound = null; // after the cleanup: the feedback screen saves on its way out
     if (window.speechSynthesis) window.speechSynthesis.cancel();
     root.replaceChildren();
diff --git a/src/content/courses/validate.js b/src/content/courses/validate.js
index 9f09150a1..5fca70a4c 100644
--- a/src/content/courses/validate.js
+++ b/src/content/courses/validate.js
@@ -8,7 +8,6 @@ import { checkChart, chartWords, checkChartQuestion, hasChart } from '../../core
 import { flatLesson } from '../../core/micro.js';
 import { DRILLS } from '../../core/progress.js';
 import { drillPrompt } from '../../core/lessondrill.js';
-import { reelOn } from '../../core/reel.js';
 import promptsEn from '../prompts.en.js';
 import promptsNl from '../prompts.nl.js';
 import { BANKS } from './banklist.js';
@@ -292,20 +291,15 @@ export function checkVoiceModule(en, nl, meta) {
     const drills = (l) => JSON.stringify(l.parts.map((p) => (p.drill ? [p.drill.id, p.drill.promptId] : null)));
     if (drills(a) !== drills(b)) errs.push(`${id}: drill parts differ between en and nl (the part, the drill id and the promptId must match)`);
   }
-  // The course home offers "Say it" from the index alone, so it must list exactly the lessons with a drill.
-  const has = meta.lessons.filter((id) => [en, nl].some((file) => ((file && file.lessons) || []).some((l) => l && l.id === id && (l.parts || []).some((p) => p && p.drill))));
-  const listed = meta.drills || [];
-  if (listed.join() !== has.join()) errs.push(`${meta.id}: index drills [${listed.join(', ')}] differ from the lessons with a drill part [${has.join(', ')}] (meta.drills, in lesson order)`);
   return errs;
 }
 
 // A part that starts a drill (speak-words-contract): a known drill and a prompt the app can rebuild in both
-// languages; never with a voice, a film or in a module shown as a reel (the way back opens the step screens).
-export function checkDrill(p, moduleId, w, errs) {
+// languages; never with a voice or a film.
+export function checkDrill(p, w, errs) {
   const d = p.drill;
   if ('voice' in p) errs.push(`${w}: a part has a voice or a drill, not both`);
   if (p.film) errs.push(`${w}: a film part cannot start a drill`);
-  if (reelOn(moduleId)) errs.push(`${w}: a module shown as a reel cannot have a drill part`);
   if (!d || typeof d !== 'object' || Array.isArray(d)) { errs.push(`${w}: drill must be an object { id, promptId }`); return; }
   for (const k of Object.keys(d)) if (k !== 'id' && k !== 'promptId') errs.push(`${w}: unknown drill field ${k}`);
   if (!DRILLS.includes(d.id)) { errs.push(`${w}: drill id must be one of ${DRILLS.join(', ')}`); return; }
@@ -445,7 +439,7 @@ export function checkParts(l, meta, lang, errs, whyPending = undefined) {
     if ('voice' in p) checkVoice(p.voice, w, errs);
     checkWhy(p, w, errs, Array.isArray(whyPending) && !whyPending.includes(l.id));
     checkSimpler(p, w, errs);
-    if ('drill' in p) checkDrill(p, meta && meta.id, w, errs);
+    if ('drill' in p) checkDrill(p, w, errs);
     const ask = p.ask;
     if (!Array.isArray(ask) || ask.length < 1 || ask.length > 3) { errs.push(`${w}: ask needs 1 to 3 questions`); return; }
     let hasRecall = false;
diff --git a/src/core/course.js b/src/core/course.js
index b06d43d8a..b5c3a23b9 100644
--- a/src/core/course.js
+++ b/src/core/course.js
@@ -568,8 +568,7 @@ export function courseTodayPick(state, subject, lang, today, modules = MODULES,
   const done = all.filter((x) => lessons[x.lessonId] && lessons[x.lessonId].passed);
   const sit = done.find((x) => !lessons[x.lessonId].situation);
   if (sit) return { reason: 'situation', ...sit };
-  // A Speaking lesson has "Say it" only with a drill part (the index lists them, meta.drills).
-  const say = done.find((x) => !lessons[x.lessonId].sayIt && (subject !== 'speak' || (modules.find((m) => m.id === x.moduleId).drills || []).includes(x.lessonId)));
+  const say = done.find((x) => !lessons[x.lessonId].sayIt);
   if (say) return { reason: 'sayIt', ...say };
   if (due) return { reason: 'due', count: due };
   const last = (((state.courses || {})[subject]) || {}).lastMaintenance || null;
diff --git a/src/core/reel.js b/src/core/reel.js
index dd57af0c1..30a6bad6e 100644
--- a/src/core/reel.js
+++ b/src/core/reel.js
@@ -51,6 +51,7 @@ export function reelCards(lesson, { filmMain = false } = {}) {
         g += 1;
       });
       if (part.voice) cards.push({ kind: 'voice', part: i });
+      if (part.drill) cards.push({ kind: 'drill', part: i });
       if (part.example) cards.push({ kind: 'example', part: i, faded: part.example.kind === 'faded' });
     }
     cards.push({ kind: 'quiz', part: i });
@@ -66,4 +67,4 @@ export function firstCardOf(cards, part) {
 }
 
 // A gated card keeps the forward swipe locked until the learner has done what it asks.
-export const gated = (card) => card.kind === 'pre' || card.kind === 'quiz' || card.kind === 'voice' || card.kind === 'again' || (card.kind === 'example' && !!card.faded);
+export const gated = (card) => card.kind === 'pre' || card.kind === 'quiz' || card.kind === 'voice' || card.kind === 'drill' || card.kind === 'again' || (card.kind === 'example' && !!card.faded);
diff --git a/src/ui/drillround.js b/src/ui/drillround.js
index 5b6b92958..ccf3f09c5 100644
--- a/src/ui/drillround.js
+++ b/src/ui/drillround.js
@@ -11,8 +11,9 @@ export const inRound = (screen) => IN_ROUND.includes(screen);
 
 const hist = () => (typeof history !== 'undefined' && typeof history.pushState === 'function' ? history : null);
 // The one history entry a lesson round adds, so the back button has something to pop.
-const pushEntry = () => { const x = hist(); if (x && !(x.state && x.state.vpDrill)) x.pushState({ vpDrill: 1 }, ''); };
-const dropEntry = () => { const x = hist(); if (x && x.state && x.state.vpDrill) x.back(); };
+// history.back() lands a moment later (app.drillDropping): a round started in between gets its entry then (watchBack).
+const pushEntry = (app) => { const x = hist(); if (x && !app.drillDropping && !(x.state && x.state.vpDrill)) x.pushState({ vpDrill: 1 }, ''); };
+const dropEntry = (app) => { const x = hist(); if (x && !app.drillDropping && x.state && x.state.vpDrill) { app.drillDropping = true; x.back(); } };
 
 // visit: { subject, moduleId, lessonId, partId, from, guesses, done }. false when the prompt cannot be rebuilt.
 export function startDrillPart(app, visit, drill) {
@@ -21,18 +22,19 @@ export function startDrillPart(app, visit, drill) {
   app.setState(setVisit(app.state, cleanVisit({ ...visit, pending: true, ts: Date.now() })));
   app.session = null;
   app.lessonRound = { subject: visit.subject, lessonId: visit.lessonId, back: true };
-  pushEntry();
+  pushEntry(app);
   app.go('round', { prompt, modifier: null });
   return true;
 }
 
-// "Say it" (done card, situation screen, course home): a Speaking lesson has its drill's prompt, or no button.
-export const hasSayIt = (subject, lesson, content) => subject !== 'speak' || !!lessonDrill(lesson, content);
+// The "Say it" button (done card, situation screen): a Speaking lesson with a drill practises that drill.
+export const sayItLabel = (subject, lesson, content) => (subject === 'speak' && lessonDrill(lesson, content) ? 'drillSayIt' : 'openSayIt');
 
-// The "Say it" round of a Speaking lesson. It ends on home as any "Say it" round; without a drill the lesson opens.
-export function startSayItDrill(app, moduleId, lesson) {
+// The "Say it" round of a Speaking lesson with a drill. It ends on home as any "Say it" round. false without a drill:
+// then the lesson's own sayIt text is the round, as in the other subjects (speak.voice).
+export function startSayItDrill(app, lesson) {
   const found = lessonDrill(lesson, app.content);
-  if (!found) { app.go('lesson', { subject: 'speak', moduleId, lessonId: lesson.id }); return true; }
+  if (!found) return false;
   app.session = null;
   app.lessonRound = { subject: 'speak', lessonId: lesson.id, back: false };
   app.go('round', { prompt: found.prompt, modifier: null });
@@ -47,12 +49,18 @@ export function drillRoundSaved(app) {
 
 // Where a lesson round goes when it ends or is left: the lesson it came from, else home.
 export function backToLesson(app, modules = MODULES) {
-  dropEntry();
+  dropEntry(app);
   const visit = cleanVisit(app.state.ui && app.state.ui.drillVisit);
   if (visit) app.setState(setVisit(app.state, { ...visit, ts: Date.now() })); // however long the round took
   return lessonTarget(visit, modules) || ['home', {}];
 }
 
+// He reached home another way (a shared link, a lesson that did not load): the next start stays home too.
+export function stayHome(app) {
+  const visit = cleanVisit(app.state.ui && app.state.ui.drillVisit);
+  if (visit && visit.pending) app.setState(setVisit(app.state, { ...visit, pending: false }));
+}
+
 // app.go from the screen `from`: a lesson round that leaves the round screens goes back to its lesson.
 export function routeLeave(app, from, screen, params, modules = MODULES) {
   if (!app.lessonRound || !app.lessonRound.back || !inRound(from) || inRound(screen)) return [screen, params];
@@ -62,13 +70,19 @@ export function routeLeave(app, from, screen, params, modules = MODULES) {
 // The phone's back button popped the round's entry: leave the round (app.go turns home into the lesson).
 export function watchBack(app, root, win = window) {
   win.addEventListener('popstate', () => {
-    if (app.lessonRound && app.lessonRound.back && inRound(root.dataset.screen)) app.go('home');
+    const inLessonRound = !!(app.lessonRound && app.lessonRound.back && inRound(root.dataset.screen));
+    if (app.drillDropping) { // our own back() has landed, not his
+      app.drillDropping = false;
+      if (inLessonRound) pushEntry(app);
+      return;
+    }
+    if (inLessonRound) app.go('home');
   });
 }
 
 // At a fresh start: a round left halfway by a reload opens its lesson again.
 export function resumeAtBoot(app, modules = MODULES) {
-  dropEntry(); // the entry of before the reload
+  dropEntry(app); // the entry of before the reload
   const target = resumeTarget(app.state, Date.now(), modules);
   if (!target) return false;
   app.go(...target);
diff --git a/src/ui/lesson.js b/src/ui/lesson.js
index 071dff22b..5ba8c754f 100644
--- a/src/ui/lesson.js
+++ b/src/ui/lesson.js
@@ -30,7 +30,7 @@ import { goalProgress } from '../core/flair.js';
 import { CARD_XP, pendingAgain } from '../core/micro.js';
 import { cheerOn, play as playCue } from '../core/sound.js';
 import { voicePart } from './voicepart.js';
-import { drillCard, startDrillPart, hasSayIt } from './drillround.js';
+import { drillCard, startDrillPart, sayItLabel } from './drillround.js';
 import { visitOf, setVisit, clearVisit, cleanVisit } from '../core/lessondrill.js';
 import { unclearKey, hasUnclear, markUnclear } from '../core/unclear.js';
 
@@ -254,6 +254,14 @@ export function renderLesson(app, params, root) {
     const visit = visitOf(app.state, lesson.id, Date.now());
     const drillDone = new Set(visit && visit.done ? [visit.partId] : []);
     const visitNow = (partId, extra) => ({ subject, moduleId, lessonId: lesson.id, partId, from: (params || {}).from, guesses, done: drillDone.has(partId), ...extra });
+    // The card of a drill part, for the step screen and the reel. redraw(): he said it out loud, the part is ready.
+    const drillReady = (part) => drillDone.has(part.id) || partDone(lessonsNow(), lesson.id, part.id);
+    const drillNode = (part, redraw) => drillCard(app, {
+      drill: part.drill, ready: drillReady(part),
+      onStart: () => startDrillPart(app, visitNow(part.id), part.drill),
+      onSaid: () => { drillDone.add(part.id); app.setState(setVisit(app.state, cleanVisit(visitNow(part.id, { pending: false, ts: Date.now() })))); redraw(); },
+    });
+    const forgetVisit = (partId) => { if (visitOf(app.state, lesson.id, Date.now())?.partId === partId) app.setState(clearVisit(app.state)); };
     let planDraft = '';
     let planTimer = null;
     // While he types the draft is kept on this device; leaving turns it into the plan.
@@ -496,15 +504,9 @@ export function renderLesson(app, params, root) {
       }
       if (it.kind === 'drill') {
         // Start the drill (the round comes back here) or say it aloud; the button is there once one of the two is done.
-        const ready = drillDone.has(part.id) || partDone(lessonsNow(), lesson.id, part.id);
-        const card = drillCard(app, {
-          drill: part.drill, ready,
-          onStart: () => startDrillPart(app, visitNow(part.id), part.drill),
-          onSaid: () => { drillDone.add(part.id); app.setState(setVisit(app.state, cleanVisit(visitNow(part.id, { pending: false, ts: Date.now() })))); draw(); },
-        });
         const extras = closes ? endExtras().filter(Boolean) : [];
-        show(card, extras.length ? h('section', { class: 'card' }, ...extras) : null,
-          h('button', { class: 'btn btn-primary btn-big', disabled: !ready, onclick: goOn }, t('quizNext')), back());
+        show(drillNode(part, draw), extras.length ? h('section', { class: 'card' }, ...extras) : null,
+          h('button', { class: 'btn btn-primary btn-big', disabled: !drillReady(part), onclick: goOn }, t('quizNext')), back());
         return;
       }
       if (it.kind === 'film') {
@@ -677,6 +679,7 @@ export function renderLesson(app, params, root) {
         const before = app.state;
         const res = applyPart(before, { subject, lessonId: lesson.id, partId: parts[pidx].id, partIds, firstTry, sure, lang: app.lang, cards: cardList }, app.today(), Date.now());
         saveResult(before, res.state);
+        forgetVisit(parts[pidx].id);
         lastRes = res;
         runXp += res.xp;
         unlock(i);
@@ -778,6 +781,13 @@ export function renderLesson(app, params, root) {
           el.classList.add('voice-card');
           voiceLive = voicePart(app, { lessonId: lesson.id, part, onChange: (ok) => setGate(i, ok) });
           body.push(voiceLive.el, ...(lastRead(i) && isLastPart(i) ? endExtras() : []));
+        } else if (c.kind === 'drill') {
+          el.classList.add('drill-pane');
+          if (drillReady(part)) unlock(i); // back from the round, or said before
+          const host = h('div', {});
+          const drawDrill = () => host.replaceChildren(drillNode(part, () => { unlock(i); drawDrill(); if (nextBtns[i]) nextBtns[i].focus({ preventScroll: true }); }));
+          drawDrill();
+          body.push(host, ...(lastRead(i) && isLastPart(i) ? endExtras() : []));
         } else if (c.kind === 'example') {
           el.classList.add('example-card');
           if (c.faded && lesson.example.kind === 'faded') {
@@ -918,7 +928,7 @@ export function renderLesson(app, params, root) {
       const prev = app.state;
       const res = applyPart(prev, { subject, lessonId: lesson.id, partId: parts[pi].id, partIds, firstTry, sure, lang: app.lang }, app.today(), Date.now());
       saveResult(prev, res.state);
-      if (visitOf(app.state, lesson.id, Date.now())?.partId === parts[pi].id) app.setState(clearVisit(app.state));
+      forgetVisit(parts[pi].id);
       const passed = !!(lessonsNow()[lesson.id] || {}).passed;
       const to = passed ? pi + 1 : nextPart(lessonsNow(), lesson.id, partIds);
       if (res.lessonDone || to >= parts.length || to === pi) { done(res); return; }
@@ -1073,7 +1083,7 @@ export function renderLesson(app, params, root) {
         onBack: through(exit),
         more: [
           h('button', { class: 'btn btn-ghost', onclick: () => app.go('situation', nextParams(params, { subject, moduleId, lessonId: lesson.id })) }, ico('drama'), ' ', t('openSituation')),
-          hasSayIt(subject, lesson, app.content) ? h('button', { class: 'btn btn-ghost', onclick: () => app.startSayIt(subject, moduleId, lesson.id) }, ico('mic'), ' ', t(subject === 'speak' ? 'drillSayIt' : 'openSayIt')) : null,
+          h('button', { class: 'btn btn-ghost', onclick: () => app.startSayIt(subject, moduleId, lesson.id) }, ico('mic'), ' ', t(sayItLabel(subject, lesson, app.content))),
           explainBack(),
           planCard(),
           minimal ? null : guessCard(),
@@ -1098,6 +1108,7 @@ export function renderLesson(app, params, root) {
       item = partItems(pi).findIndex((x) => x.kind === 'drill');
       visit.guesses.forEach((g, i) => { if (g != null) guesses[i] = g; });
       app.setState(setVisit(app.state, { ...visit, pending: false }));
+      if (reelMode) { openReel(reelCards(lesson, { filmMain: filmIsMain(lesson) }).findIndex((c) => c.kind === 'drill' && c.part === at)); return; }
       stepped = true;
       draw();
       return;
diff --git a/src/ui/situation.js b/src/ui/situation.js
index 0a9363ab6..fadd54484 100644
--- a/src/ui/situation.js
+++ b/src/ui/situation.js
@@ -7,7 +7,7 @@ import { h } from './dom.js';
 import { ico } from './icons.js';
 import { applySituation, paragraphs } from '../core/course.js';
 import { paraNodes } from './lesson.js';
-import { hasSayIt } from './drillround.js';
+import { sayItLabel } from './drillround.js';
 import { runGrade, runScene } from '../core/coursecoach.js';
 import { pushbackTurns, runPushback, runPushbackGrade, applyPushback } from '../core/pushback.js';
 import { createRecognizer, speechSupported, refreshOnDevice } from '../core/speech.js';
@@ -140,7 +140,7 @@ export function renderSituation(app, params, root) {
         h('p', { class: 'said' }, lesson.situation.model)),
       // Spread, not null: replaceChildren would render a null as text.
       ...(pushbackTurns(lesson.situation).length ? [h('button', { class: 'btn btn-ghost pb-open', onclick: () => pushback(lesson, answer) }, t('pbOpen'))] : []),
-      ...(hasSayIt(subject, lesson, app.content) ? [h('button', { class: 'btn btn-ghost', onclick: () => app.startSayIt(subject, moduleId, lesson.id) }, ico('mic'), ' ', t(subject === 'speak' ? 'drillSayIt' : 'openSayIt'))] : []),
+      h('button', { class: 'btn btn-ghost', onclick: () => app.startSayIt(subject, moduleId, lesson.id) }, ico('mic'), ' ', t(sayItLabel(subject, lesson, app.content))),
       h('button', { class: 'btn btn-primary btn-big', onclick: exit }, t('backToCourse')));
   }
 
diff --git a/tests/drillsayit.test.js b/tests/drillsayit.test.js
index 19fc16d4e..748796a1d 100644
--- a/tests/drillsayit.test.js
+++ b/tests/drillsayit.test.js
@@ -1,5 +1,5 @@
-// "Say it" on a lesson of subject speak starts the drill of that lesson; without a drill part it is left out.
-// Other subjects keep what they had.
+// "Say it" on a lesson of subject speak starts the drill of that lesson; without a drill part (speak.voice) it is
+// the lesson's own sayIt text, as in the other subjects.
 import { test } from 'node:test';
 import assert from 'node:assert/strict';
 import { installFakeDom } from './fixtures/fakedom.js';
@@ -7,14 +7,13 @@ import { defaultState } from '../src/core/storage.js';
 import { translator } from '../src/i18n.js';
 import { normaliseModule } from '../src/content/courses/index.js';
 import { courseTodayPick } from '../src/core/course.js';
-import { validateModule } from '../src/content/courses/validate.js';
 import nl from '../src/content/prompts.nl.js';
-import { drillModule, drillLesson, LESSON_ID } from './fixtures/drill-sample.js';
-import { sampleModule, sampleLesson, SAMPLE_META } from './fixtures/micro-sample.js';
+import { drillModule, LESSON_ID } from './fixtures/drill-sample.js';
+import { sampleModule, SAMPLE_META } from './fixtures/micro-sample.js';
 
 installFakeDom();
 const { renderSituation } = await import('../src/ui/situation.js');
-const { startSayItDrill, hasSayIt } = await import('../src/ui/drillround.js');
+const { startSayItDrill, sayItLabel } = await import('../src/ui/drillround.js');
 
 const t = translator('nl');
 const tick = () => new Promise((r) => setTimeout(r, 0));
@@ -34,21 +33,21 @@ const byText = (root, text) => [...root.querySelectorAll('button')].find((b) =>
 
 test('the drill of the lesson opens with its prompt; the round marks the lesson and returns home as before', () => {
   const { app, calls } = fakeApp(drillMod);
-  startSayItDrill(app, 'speak.sample', drillMod.lessons[0]);
+  assert.equal(startSayItDrill(app, drillMod.lessons[0]), true);
   assert.equal(calls.at(-1)[0], 'round');
   assert.equal(calls.at(-1)[1].prompt.id, 'work:w01');
   assert.equal(calls.at(-1)[1].prompt.drill, 'real');
   assert.equal(app.session, null);
   assert.deepEqual(app.lessonRound, { subject: 'speak', lessonId: LESSON_ID, back: false });
-  // a lesson without one (only reachable by an old link) opens instead
-  startSayItDrill(app, 'speak.sample', plainMod.lessons[0]);
-  assert.deepEqual(calls.at(-1), ['lesson', { subject: 'speak', moduleId: 'speak.sample', lessonId: LESSON_ID }]);
+  // a lesson without one: not this round, app.startSayIt goes on with the lesson's own text
+  assert.equal(startSayItDrill(app, plainMod.lessons[0]), false);
+  assert.equal(calls.length, 1);
 });
 
-test('which lessons offer "Say it"', () => {
-  assert.equal(hasSayIt('speak', drillMod.lessons[0], nl), true);
-  assert.equal(hasSayIt('speak', plainMod.lessons[0], nl), false);
-  assert.equal(hasSayIt('eng', plainMod.lessons[0], nl), true);
+test('what the "Say it" button says', () => {
+  assert.equal(sayItLabel('speak', drillMod.lessons[0], nl), 'drillSayIt');
+  assert.equal(sayItLabel('speak', plainMod.lessons[0], nl), 'openSayIt');
+  assert.equal(sayItLabel('eng', drillMod.lessons[0], nl), 'openSayIt');
 });
 
 // Through the situation screen to the result, where the button sits.
@@ -65,28 +64,18 @@ async function situationResult(subject, mod) {
   return { root, app, calls };
 }
 
-test('the situation screen: the drill button for a lesson with one, none without, unchanged elsewhere', async () => {
+test('the situation screen: the drill button for a lesson with one, the old button without, unchanged elsewhere', async () => {
   assert.ok(byText((await situationResult('speak', drillMod)).root, t('drillSayIt')));
   const none = (await situationResult('speak', plainMod)).root;
   assert.equal(byText(none, t('drillSayIt')), undefined);
-  assert.equal(byText(none, t('openSayIt')), undefined);
+  assert.ok(byText(none, t('openSayIt')), 'speak.voice keeps "Explain it out loud"');
   assert.ok(byText((await situationResult('eng', plainMod)).root, t('openSayIt')));
 });
 
-test('the course home suggests "say it" for a Speaking lesson only when the index says it has a drill', () => {
+test('the course home suggests "say it" for a Speaking lesson as for any other', () => {
   const lessons = { [LESSON_ID]: { read: 1, passed: 1, opened: 1, situation: { pts: 3, ts: 1 } } };
-  const state = (subject) => ({ ...defaultState(), courses: { ...defaultState().courses, [subject]: { ...defaultState().courses[subject], lessons } } });
-  const meta = (subject, drills) => [{ ...SAMPLE_META, id: `${subject}.sample`, subject, ...(drills ? { drills } : {}) }];
-  const pick = (subject, mods) => courseTodayPick(state(subject), subject, 'nl', '2026-12-23', mods);
-  assert.equal(pick('speak', meta('speak', [LESSON_ID])).reason, 'sayIt');
-  assert.notEqual(pick('speak', meta('speak')).reason, 'sayIt');
-  assert.equal(pick('eng', meta('eng')).reason, 'sayIt');
-});
-
-test('the index lists exactly the Speaking lessons with a drill', () => {
-  const meta = { ...SAMPLE_META, id: 'speak.sample', subject: 'speak' };
-  const run = (m, lesson) => validateModule({ lessons: [lesson('en')] }, { lessons: [lesson('nl')] }, m).filter((e) => /meta\.drills|index drills/.test(e));
-  assert.equal(run(meta, drillLesson).length, 1, 'a drill the index does not list');
-  assert.deepEqual(run({ ...meta, drills: [LESSON_ID] }, drillLesson), []);
-  assert.equal(run({ ...meta, drills: [LESSON_ID] }, sampleLesson).length, 1, 'listed without one');
+  for (const subject of ['speak', 'eng']) {
+    const state = { ...defaultState(), courses: { ...defaultState().courses, [subject]: { ...defaultState().courses[subject], lessons } } };
+    assert.equal(courseTodayPick(state, subject, 'nl', '2026-12-23', [{ ...SAMPLE_META, id: `${subject}.sample`, subject }]).reason, 'sayIt');
+  }
 });
diff --git a/tests/drillvalidate.test.js b/tests/drillvalidate.test.js
index 69e659f27..2a8328906 100644
--- a/tests/drillvalidate.test.js
+++ b/tests/drillvalidate.test.js
@@ -29,14 +29,13 @@ test('a part has a voice or a drill, not both, and a drill is not on a film part
   assert.match(errsOf(withPart({ film: true })).join(), /film part cannot start a drill/);
 });
 
-test('a drill cannot sit in a lesson shown as a reel', () => {
-  const errs = errsOf(drillLesson('nl'), 'nl', { ...META, id: 'eng.gridbasics' });
-  assert.match(errs.join(), /reel/);
+test('a drill may sit in a lesson shown as a reel', () => {
+  assert.deepEqual(errsOf(drillLesson('nl'), 'nl', { ...META, id: 'eng.gridbasics' }), []);
 });
 
 test('every Speaking lesson has a part done out loud, and en and nl agree which', () => {
   const file = (l) => ({ lessons: [l] });
-  assert.deepEqual(checkVoiceModule(file(drillLesson('en')), file(drillLesson('nl')), { ...META, drills: [LESSON_ID] }), []);
+  assert.deepEqual(checkVoiceModule(file(drillLesson('en')), file(drillLesson('nl')), META), []);
   const none = checkVoiceModule(file(sampleLesson('en')), file(sampleLesson('nl')), META);
   assert.equal(none.filter((e) => /done out loud/.test(e)).length, 2);
   assert.deepEqual(checkVoiceModule(file(sampleLesson('en')), file(sampleLesson('nl')), SAMPLE_META), [], 'other subjects need none');
diff --git a/tests/lessondrill.test.js b/tests/lessondrill.test.js
index 3d0a85858..73968fc36 100644
--- a/tests/lessondrill.test.js
+++ b/tests/lessondrill.test.js
@@ -2,18 +2,20 @@
 // the round's exits and a reload. Driven through the fake DOM with a fixture module.
 import { test } from 'node:test';
 import assert from 'node:assert/strict';
+import { readFileSync } from 'node:fs';
 import { installFakeDom } from './fixtures/fakedom.js';
 import { defaultState, load, KEY } from '../src/core/storage.js';
 import { translator } from '../src/i18n.js';
 import { normaliseModule } from '../src/content/courses/index.js';
 import { drillPrompt, lessonDrill, cleanVisit, visitOf, resumeTarget, VISIT_TTL } from '../src/core/lessondrill.js';
+import { reelCards, gated } from '../src/core/reel.js';
 import nl from '../src/content/prompts.nl.js';
 import en from '../src/content/prompts.en.js';
 import { drillModule, DRILL, DRILL_PART, LESSON_ID } from './fixtures/drill-sample.js';
 
 installFakeDom();
 const { renderLesson } = await import('../src/ui/lesson.js');
-const { backToLesson, routeLeave, resumeAtBoot, watchBack } = await import('../src/ui/drillround.js');
+const { backToLesson, stayHome, routeLeave, resumeAtBoot, watchBack, startDrillPart } = await import('../src/ui/drillround.js');
 
 const tick = () => new Promise((r) => setTimeout(r, 0));
 const t = translator('nl');
@@ -127,6 +129,9 @@ test('Start opens the round with exactly that prompt and remembers the way back'
   assert.equal(app.state.ui.drillVisit.guesses.length, 1, 'the guess is kept');
   assert.equal(app.state.ui.drillVisit.pending, false);
   assert.equal(primary(back).disabled, true, 'left early: not done yet');
+  const kept = app.state.ui.drillVisit.guesses;
+  byText(back, t('drillStart')).click();
+  assert.deepEqual(app.state.ui.drillVisit.guesses, kept, 'the guess is back in the lesson, a second round keeps it too');
 });
 
 test('the phone’s back button: popstate in the round goes back to the lesson, elsewhere it does nothing', () => {
@@ -144,6 +149,60 @@ test('the phone’s back button: popstate in the round goes back to the lesson,
   assert.equal(calls.length, 1);
 });
 
+test('a round started before our own history.back() has landed is not broken off by it, and gets its entry', () => {
+  const { app, calls } = fakeApp();
+  const pops = [];
+  const hist = { entries: [null], get state() { return this.entries.at(-1); }, pushState(s) { this.entries.push(s); }, back() { pops.push(() => { this.entries.pop(); handler(); }); } };
+  globalThis.history = hist;
+  const root = { dataset: { screen: 'lesson' } };
+  let handler = null;
+  watchBack(app, root, { addEventListener: (ev, fn) => { handler = fn; } });
+  const visit = { ...params, partId: DRILL_PART, guesses: [], done: false };
+  startDrillPart(app, visit, DRILL);
+  root.dataset.screen = 'round';
+  routeLeave(app, 'round', 'home', {}, META); // the cross: back() is on its way
+  app.lessonRound = null;
+  startDrillPart(app, visit, DRILL); // and he starts again at once
+  const n = calls.length;
+  pops.shift()();
+  assert.equal(calls.length, n, 'the second round goes on');
+  assert.deepEqual(hist.entries, [null, { vpDrill: 1 }], 'with something for the back button to pop');
+  hist.entries.pop();
+  handler();
+  assert.deepEqual(calls.at(-1), ['home', undefined], 'his own back still leaves it');
+});
+
+// The lesson as a reel (core/reel.js): the same part, on a card.
+const REEL = { subject: 'eng', moduleId: 'eng.gridbasics', lessonId: LESSON_ID };
+test('the reel has a card for the drill: locked until the round or “I said it out loud”', async () => {
+  const lesson = normaliseModule(drillModule('nl')).lessons[0];
+  const cards = reelCards(lesson);
+  const at = cards.findIndex((c) => c.kind === 'drill');
+  assert.ok(at > 0);
+  assert.equal(cards[at + 1].kind === 'quiz' || cards[at + 1].kind === 'example', true);
+  assert.equal(gated(cards[at]), true);
+  const visit = (done) => ({ ...REEL, partId: DRILL_PART, guesses: ['Watt'], done, pending: true, ts: Date.now() });
+  // back from a round broken off: straight on the drill card, still locked
+  const { app, calls } = fakeApp({ ...defaultState(), ui: { drillVisit: visit(false) } });
+  fakeHistory();
+  const root = await open(app, REEL);
+  const pane = root.querySelector('.drill-pane');
+  assert.ok(pane && pane.querySelector('.drill-start'), 'the drill card, not the trail');
+  assert.equal(app.state.ui.drillVisit.pending, false);
+  const next = () => pane.querySelector('.reel-next');
+  assert.equal(next().hidden, true);
+  byText(pane, t('drillStart')).click();
+  assert.equal(calls.at(-1)[0], 'round');
+  assert.equal(app.state.ui.drillVisit.moduleId, REEL.moduleId);
+  byText(pane, t('drillSaid')).click();
+  assert.equal(next().hidden, false);
+  assert.ok(pane.querySelector('.drill-done'));
+  // back from a finished round
+  const done = fakeApp({ ...defaultState(), ui: { drillVisit: visit(true) } });
+  const again = await open(done.app, REEL);
+  assert.equal(again.querySelector('.drill-pane .reel-next').hidden, false);
+});
+
 test('after a reload halfway the lesson opens on the same part, with the guesses and the done state kept', async () => {
   const { app, calls } = fakeApp({ ...defaultState(), ui: { drillVisit: { subject: 'speak', moduleId: 'speak.sample', lessonId: LESSON_ID, partId: DRILL_PART, guesses: ['Watt'], done: true, pending: true, ts: Date.now() } } });
   const hist = fakeHistory();
@@ -195,6 +254,37 @@ test('a prompt that cannot be rebuilt: only “I said it out loud”, and the le
   assert.equal(primary(root).disabled, false);
 });
 
+test('a long round keeps the visit fresh, and a "Say it" round of the done card is not sent to a lesson', () => {
+  const { app } = fakeApp({ ...defaultState(), ui: { drillVisit: { ...params, partId: DRILL_PART, guesses: [], done: false, pending: true, ts: Date.now() - VISIT_TTL - 1000 } } });
+  fakeHistory();
+  app.lessonRound = { subject: 'speak', lessonId: LESSON_ID, back: false };
+  assert.deepEqual(routeLeave(app, 'round', 'home', {}, META), ['home', {}]);
+  app.lessonRound.back = true;
+  assert.equal(routeLeave(app, 'round', 'home', {}, META)[0], 'lesson');
+  assert.ok(visitOf(app.state, LESSON_ID, Date.now()), 'still there for the lesson to open on');
+});
+
+test('a part he passed before: the way on is open, the drill can be done again', async () => {
+  const passed = defaultState();
+  passed.courses = { ...passed.courses, speak: { ...passed.courses.speak, lessons: { [LESSON_ID]: { opened: 1, passed: 1, parts: Object.fromEntries(drillModule('nl').lessons[0].parts.map((p) => [p.id, { ts: 1, ok: true }])) } } } };
+  const { app } = fakeApp(passed);
+  const root = await toDrill(app);
+  assert.equal(primary(root).disabled, false);
+  assert.ok(byText(root, t('drillAgain')));
+});
+
+test('home reached another way (a shared link): the next start does not go back to the lesson, what was done stays', () => {
+  const { app } = fakeApp({ ...defaultState(), ui: { drillVisit: { ...params, partId: DRILL_PART, guesses: ['Watt'], done: true, pending: true, ts: Date.now() } } });
+  fakeHistory();
+  stayHome(app);
+  assert.equal(resumeAtBoot(app, META), false);
+  assert.equal(visitOf(app.state, LESSON_ID, Date.now()).done, true);
+  const before = app.state;
+  stayHome(app);
+  assert.equal(app.state, before, 'nothing written when there is nothing to settle');
+  assert.match(readFileSync(new URL('../src/app.js', import.meta.url), 'utf8'), /screen === 'home'\) stayHome\(this\)/, 'app.go calls it');
+});
+
 test('backToLesson without a usable record goes home', () => {
   const { app } = fakeApp();
   fakeHistory();
```
