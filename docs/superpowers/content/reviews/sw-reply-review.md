# Review: Reply (branch sw-reply, a6c43b546, 35537f409, 7e0172c77)

**Verdict: merge after the fixes below.** The privacy side and the muting hold. Two things must change first: a phone's screen timeout now throws away long takes in every voice lesson, and half an exchange counts as a good take. Line numbers are those of 7e0172c77.

## Important

1. **The screen going dark throws the take away, in all voice lessons** (`src/ui/voicepart.js:134-150`). Stop-on-hidden is new for every voice part, and nothing in the app keeps the screen on. Scenario: he records a 60 s part and does not touch the screen; the phone's screen timeout (often 30 s) hides the app and the take is gone. 34 of the 44 voice parts in `speak.voice` (both languages counted) allow more than 30 s. Before this branch a hidden app did not end the take. Fix: a screen wake lock while recording, let go afterwards.
2. **Half an exchange counts as done** (`:276`, `:216-231`, `:241`). "Klaar" is offered at every line, and the time limit also ends the take there. With three seconds of voice after line 1 of 3 the part is done, is logged, and asks "Bleef je bij je punt toen de ander aandrong?" about a line he never saw. Without a microphone all lines are required. Fix: before the last line the button says "Stop"; stopping or running out of time there keeps nothing and says why.
3. **A microphone that the phone only silences goes unnoticed** (`:209`). Only `ended` is handled. During a call that sends `mute`, the silence would be measured as his pauses. Fix: `mute` interrupts too. Our own muting (`enabled = false`) gave no `mute` event in Chromium.

## Medium

4. **Marks are off when the recorder starts late** (`:167-173`, `:236`). The clock starts right after `rec.start()`. If the sound starts L later, the cut sits L too late: muted silence stays in, the first L of his answer goes, and "je begon na" is L too short. Desktop Chromium: 42 to 56 ms to `onstart`, cut edges within 41 ms, so harmless there; a phone may be slower. Fix: compare the clock at stop with the length of the sound and shift all marks (at most 2 s).
5. **The microphone can open while a voice still sounds** (`:213`, `:101-107`). When the voice was not started by this part, `stopVoice()` runs before `speaking` is set, so nothing is cancelled; after 2 s the microphone opens anyway. Fix: order swapped, and one more cancel after those 2 s.
6. **A second Start during decoding** (`:229`, `:277`). `busy` ends before the take is worked out. "Laat horen" redraws the card with "Start en antwoord"; a tap there starts a recording that the old result lands in. Fix: busy until decoding is done.
7. **Focus is lost at every redraw** (`:325`). After "Volgende zin" or a self-check answer, keyboard and screen reader fall back to the page. Fix: focus returns to the same button, or to the main one; "Laat horen" uses `aria-disabled`, so it keeps focus while the phone reads.
8. **A phone without a usable voice says nothing** (`:116`). The tap seems to do nothing. Fix: "Deze telefoon kon de zin niet voorlezen. Lees hem zelf."

## Small

9. "Opnieuw opnemen" while the phone reads leaves the old line sounding (`:317`). Fixed.
10. After leaving, the recorder's late stop cancels speech a second time, which could cut off the next screen (`:152`, `:225`). Fixed.
11. The validator does not notice a part that is `reply` in one language and another kind in the other, outside `speak.voice` (`src/content/courses/validate.js:278`). Fixed.

## Open, not in the diff

- `thenQuiet`: "Was je **daarna** stil" has nothing to refer to unless `coreFirst` stands before it; the contract's own example puts it after `heldLine`. Suggestion: "Stopte je na je punt, zonder uitleg of excuses?" / "Did you stop after your point, without explaining or apologising?" The text is in the approved contract, so it was left alone.
- `noShrink` is only answerable if the lesson names the words (even, misschien, eigenlijk). `heldLine` needs at least two lines. `coreFirst` is clear. The answers "Ja / Nog niet" fit all four.
- Every earlier turn says "Beantwoord.", also when the facts say "geen duidelijk begin gehoord". A last line without an answer still counts, because the part never fails on a number.
- Talking on after "Volgende zin": the running phrase is not taken for the new answer, but a short breath followed by more of the old answer is. The seconds are information only.
- If a phone silences the microphone without any event, the take is still kept. Phone step 4 checks this.
- An engine that never reports its end keeps the microphone closed for 6 s, up to 16.4 s for the longest line.
- "Opnieuw opnemen" keeps the self-check answers of the earlier take. This was already so.

## Checked and good

- Leaving while the permission prompt is open, refused permission, lock, lost track, late stream: microphone closed, nothing logged.
- Only numbers are stored; no line, audio or blob address in the state; no network request during the exchange. Lines go in as text nodes; the validator rejects `<`, `>`, `|`, `**` and line breaks.
- The old version's cleaner keeps a `reply` entry unchanged, and the sync cleaner is the same function on both sides.
- The fixture is only in `tests/`; the site copy and the service worker's list do not hold it.
- New take-strip styles: that class had none before, so existing lessons gain.
- Screenshots at 320 and 390 px, light, dark (390) and 150% text: nothing cut off; buttons at least 44 px.

## Tests against broken rules

17 rules were broken one at a time in the code with the fixes. With the builder's tests plus the first new ones 9 were caught. After four more tests 16 are caught (the time limit one by a test run that never ends). The last, the "thrown away" check in `onstop`, is doubled by the check on the ended track, so removing it changes nothing visible. Nine tests fail on the builder's code and pass with the fixes.

## Stappen op de telefoon

Reply zit nog in geen echte les; dit kan zodra de eerste les met Reply erin staat. Stap 3 kan ook met een gewone stemles.

1. Tik op "Laat horen" en daarna meteen op "Start en antwoord". De stem stopt en even later staat er "Antwoord nu, hardop."
2. Antwoord, tik op "Volgende zin", dan op "Laat horen", en antwoord als de telefoon stil is. Doe alle zinnen en tik op "Klaar". Bij het terugluisteren hoor je alleen jezelf, en het begin van je antwoord is er helemaal.
3. Neem 45 seconden op zonder het scherm aan te raken. Het scherm blijft aan en de opname loopt door.
4. Laat je tijdens een opname bellen en neem op. Terug in de app staat dat de opname is gestopt en dat er niets is bewaard.
5. Vergrendel de telefoon tijdens een opname. Na het ontgrendelen zie je dezelfde melding en is het microfoontekentje van Android weg.
6. Tik bij de eerste zin op "Stop". Je ziet dat er niets is bewaard, en je kunt opnieuw beginnen.

## Run

In a copy, removed afterwards. Builder's code: `npm test` 2650 pass, 0 fail, 2 skipped; `validate.js` passed. With the fixes: `npm test` 2662 pass, 0 fail, 2 skipped; `validate.js` passed; `node e2e/micro.mjs` all sections ok. The browser suite was not run on the builder's code as it stands. One small Chromium probe for the clock (finding 4) ran while another agent's browser suite was still going.

Not checked: a real phone, real speech engines, a real call, TalkBack, 360 px for this part (320 and 390 were), measured contrast.

## Fixes

```diff
diff --git a/e2e/micro.mjs b/e2e/micro.mjs
index 80521a866..f7bfc95f9 100644
--- a/e2e/micro.mjs
+++ b/e2e/micro.mjs
@@ -1215,6 +1215,9 @@ const replySection = (width, { scheme = 'light', reduced = false, big = false, d
       await page.waitForFunction(() => window.__tracks[0].enabled, null, { timeout: 4000 });
       await page.waitForTimeout(2500);
       await look('second turn', 'turn');
+      await btn('Volgende zin').focus();
+      await page.keyboard.press('Enter');
+      check(await page.evaluate(() => document.activeElement.classList.contains('reply-end')), 'the keyboard goes on to the button that is left');
       await btn('Klaar').click();
       await page.locator('.take-strip').waitFor({ timeout: 10000 });
       check(await page.evaluate(() => window.__tracks.every((t) => t.readyState === 'ended')), 'the microphone is off');
diff --git a/src/content/courses/validate.js b/src/content/courses/validate.js
index 544fb75ab..1886ab19f 100644
--- a/src/content/courses/validate.js
+++ b/src/content/courses/validate.js
@@ -277,7 +277,10 @@ export function checkVoice(v, w, errs) {
 // Every lesson of the voice module has at least one voice part, and en and nl agree on them.
 export function checkVoiceModule(en, nl, meta) {
   const errs = [];
-  // In every module: a reply part has as many lines in en as in nl.
+  // In every module: a voice part is the same kind in en and nl, and a reply part has as many lines in both.
+  const kinds = (file) => ((file && file.lessons) || []).flatMap((l) => (Array.isArray(l.parts) ? l.parts : []).filter((p) => p && p.voice).map((p) => [`${l.id}.${p.id}`, p.voice.kind]));
+  const nlKinds = new Map(kinds(nl));
+  for (const [id, k] of kinds(en)) if (nlKinds.has(id) && nlKinds.get(id) !== k) errs.push(`${id}: voice kind differs between en and nl`);
   const counts = (file) => ((file && file.lessons) || []).flatMap((l) => (Array.isArray(l.parts) ? l.parts : []).filter((p) => p && p.voice && Array.isArray(p.voice.lines)).map((p) => [`${l.id}.${p.id}`, p.voice.lines.length]));
   const nlCounts = new Map(counts(nl));
   for (const [id, n] of counts(en)) if (nlCounts.has(id) && nlCounts.get(id) !== n) errs.push(`${id}: voice lines differ in number between en and nl`);
diff --git a/src/i18n.js b/src/i18n.js
index 2d68b2f39..11653529b 100644
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -34,6 +34,8 @@ const STRINGS = {
     voiceStopped: 'The recording stopped because the app went to the background or the microphone was taken. Nothing was kept. Start again.',
     replyThey: 'The other person', replyYou: 'Your turn', replyHear: 'Hear it', replyStart: 'Start and answer', replyNext: 'Next line', replyEnd: 'Done',
     replyAloud: 'Answer this out loud.', replyNow: 'Answer now, out loud.', replyWait: 'The phone is reading. Answer when it stops.', replyAnswered: 'Answered.',
+    replyNoVoice: 'This phone could not read the line aloud. Read it yourself.',
+    replyNotAll: 'The recording stopped before the last line. Nothing was kept. Start again and answer every line.',
     voice_fact_before: (n, s) => `Answer ${n}: you started after ${s} ${s === '1' ? 'second' : 'seconds'}`,
     voice_fact_beforeNone: (n) => `Answer ${n}: no clear start was heard`,
     voiceVsPrev: 'Compared with your earlier take', voiceVsBase: 'Compared with your baseline',
@@ -742,6 +744,8 @@ const STRINGS = {
     voiceStopped: 'De opname is gestopt omdat de app naar de achtergrond ging of de microfoon werd overgenomen. Er is niets bewaard. Begin opnieuw.',
     replyThey: 'De ander', replyYou: 'Jouw beurt', replyHear: 'Laat horen', replyStart: 'Start en antwoord', replyNext: 'Volgende zin', replyEnd: 'Klaar',
     replyAloud: 'Antwoord hierop, hardop.', replyNow: 'Antwoord nu, hardop.', replyWait: 'De telefoon leest voor. Antwoord als hij stil is.', replyAnswered: 'Beantwoord.',
+    replyNoVoice: 'Deze telefoon kon de zin niet voorlezen. Lees hem zelf.',
+    replyNotAll: 'De opname stopte vóór de laatste zin. Er is niets bewaard. Begin opnieuw en antwoord op elke zin.',
     voice_fact_before: (n, s) => `Antwoord ${n}: je begon na ${s} ${s === '1' ? 'seconde' : 'seconden'}`,
     voice_fact_beforeNone: (n) => `Antwoord ${n}: geen duidelijk begin gehoord`,
     voiceVsPrev: 'Vergeleken met je vorige opname', voiceVsBase: 'Vergeleken met je basislijn',
diff --git a/src/ui/voicepart.js b/src/ui/voicepart.js
index 8f8b5dcee..2077419ca 100644
--- a/src/ui/voicepart.js
+++ b/src/ui/voicepart.js
@@ -63,7 +63,7 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
   let notice = '';
   const answers = {}; // self-check id -> true | false
   const reply = v.kind === 'reply';
-  const root = h('section', { class: `card voice-part${reply ? ' voice-reply' : ''}` });
+  const root = h('section', { class: `card voice-part${reply ? ' voice-reply' : ''}`, tabindex: '-1' });
   // A reply card keeps one live region, so a screen reader hears each new line as it appears.
   const body = reply ? h('div', {}) : root;
   const live = reply ? h('p', { class: 'sr-only reply-live', 'aria-live': 'polite' }) : null;
@@ -77,6 +77,8 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
   let muted = []; // [from, to] in recording time
   let marks = [0]; // recording time at which each line appeared
   let timerText = null;
+  let wakeLock = null; // keeps the screen on during a take: a dark screen hides the app and ends the take
+  let stopAt = 0; // recording time at which the recorder was told to stop
   let epoch = 0; // raised when a take is thrown away, so a late stream or recorder is closed
 
   const isDone = () => voiceDone(analysis, said) && v.check.every((c) => c in answers);
@@ -88,9 +90,17 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
   const stopTracks = (s) => { if (s) for (const tr of s.getTracks()) { try { tr.stop(); } catch { /* already stopped */ } } };
   const stopRecorder = () => {
     if (timer) { clearInterval(timer); timer = null; }
-    if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch { /* already stopped */ } }
+    if (recorder && recorder.state !== 'inactive') { stopAt = elapsed(); try { recorder.stop(); } catch { /* already stopped */ } }
   };
-  const release = () => { stopRecorder(); stopTracks(stream); stream = null; };
+  const letSleep = () => { const w = wakeLock; wakeLock = null; if (w) Promise.resolve(w.release()).catch(() => {}); };
+  const release = () => { stopRecorder(); stopTracks(stream); stream = null; letSleep(); };
+  // Without a screen lock (an older browser, battery saver) the take still works.
+  async function stayAwake(mine) {
+    try {
+      const w = await navigator.wakeLock.request('screen');
+      if (disposed || mine !== epoch || !recording) await w.release(); else wakeLock = w;
+    } catch { /* not available */ }
+  }
   const elapsed = () => (Date.now() - recStart) / 1000;
   const mutedSeconds = () => muted.reduce((sum, [a, b]) => sum + b - a, 0) + (mutedFrom === null ? 0 : elapsed() - mutedFrom);
   const setMic = (on) => { if (stream) for (const tr of stream.getTracks()) tr.enabled = on; };
@@ -100,6 +110,8 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
   // The voice has been told to stop or has ended: wait until it is quiet, plus the echo, then listen again.
   async function settle(no) {
     for (let i = 0; i < 20 && window.speechSynthesis && window.speechSynthesis.speaking; i++) await wait(100);
+    if (no !== sayNo || disposed) return;
+    if (window.speechSynthesis && window.speechSynthesis.speaking) hush(); // still busy after two seconds
     await wait(ECHO_TAIL_MS);
     if (no !== sayNo || disposed) return;
     speaking = false;
@@ -111,10 +123,12 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
     if (speaking || disposed) return;
     const no = ++sayNo;
     speaking = true;
+    notice = '';
     mute(); // before the first sound of the phone
     draw();
-    await say(v.lines[turn], app.lang);
+    const heard = await say(v.lines[turn], app.lang);
     if (no !== sayNo || disposed) return;
+    if (heard === 'failed') notice = t('replyNoVoice');
     hush(); // say() also gives up after a while: the voice must really be off
     settle(no);
   }
@@ -123,6 +137,7 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
     if (turn >= v.lines.length - 1) return;
     if (speaking) { stopVoice(); settle(sayNo); }
     turn++;
+    notice = '';
     if (recording) marks.push(elapsed());
     draw();
     announce();
@@ -149,7 +164,7 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
   const onHidden = () => { if (document.visibilityState === 'hidden') interrupt(); };
   document.addEventListener('visibilitychange', onHidden);
   const dropUrl = () => { if (url) { URL.revokeObjectURL(url); url = null; } };
-  const cleanup = () => { disposed = true; stopVoice(); document.removeEventListener('visibilitychange', onHidden); release(); dropUrl(); };
+  const cleanup = () => { disposed = true; stopVoice(); speaking = false; document.removeEventListener('visibilitychange', onHidden); release(); dropUrl(); };
   const changed = () => { if (disposed) return; draw(); onChange(isDone()); };
 
   // The recording is decoded and analysed here, then thrown away except for the blob URL to listen back.
@@ -165,8 +180,15 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
       if (disposed) return;
       let samples = audio.getChannelData(0);
       let cut = null;
-      // What the phone itself said is taken out before anything is measured.
-      if (reply) { cut = cutWindows(samples, audio.sampleRate, turns.muted); samples = cut.samples; }
+      // What the phone itself said is taken out before anything is measured. A recorder that started late
+      // holds less than the clock says: every moment moves forward by that much.
+      if (reply) {
+        const late = Math.min(2, Math.max(0, turns.stopAt - audio.duration));
+        const shift = (at) => Math.max(0, at - late);
+        turns = { muted: turns.muted.map((w) => w.map(shift)), marks: turns.marks.map(shift) };
+        cut = cutWindows(samples, audio.sampleRate, turns.muted);
+        samples = cut.samples;
+      }
       let result = analyseTake(samples, audio.sampleRate);
       if (result && reply) {
         const own = replyTake(result, turns.marks.map(cut.at), turns.muted.map(([a]) => cut.at(a)));
@@ -185,6 +207,7 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
       if (disposed) return;
       analysis = null; tier = 'self'; notice = t('voiceDecodeFail');
     } finally {
+      busy = false;
       if (ctx) { try { Promise.resolve(ctx.close()).catch(() => {}); } catch { /* closed */ } }
     }
     changed();
@@ -204,13 +227,14 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
       busy = false; tier = 'self'; notice = t('voiceNoMic'); changed(); return;
     }
     if (disposed || mine !== epoch) { stopTracks(s); return; }
-    if (document.visibilityState === 'hidden') { stopTracks(s); busy = false; return; }
+    if (document.visibilityState === 'hidden') { stopTracks(s); busy = false; draw(); return; }
     stream = s;
-    for (const tr of s.getTracks()) if (tr.addEventListener) tr.addEventListener('ended', () => { if (mine === epoch) interrupt(); });
+    // 'mute' is the phone silencing the microphone (a call), never our own muting.
+    for (const tr of s.getTracks()) if (tr.addEventListener) for (const type of ['ended', 'mute']) tr.addEventListener(type, () => { if (mine === epoch && stream === s) interrupt(); });
     muted = []; mutedFrom = null; marks = [0]; turn = 0;
     // The phone still talking (he tapped "Hear it" first): the recording starts muted.
     const voiceOn = reply && (speaking || Boolean(window.speechSynthesis && window.speechSynthesis.speaking));
-    if (voiceOn) { stopVoice(); speaking = true; setMic(false); }
+    if (voiceOn) { speaking = true; stopVoice(); setMic(false); }
     const chunks = [];
     let rec;
     try {
@@ -226,8 +250,9 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
         recording = false;
         stopVoice(); speaking = false; // "Done" while the phone was still reading
         release();
-        busy = false;
-        if (!disposed) finish(chunks, type, { muted, marks });
+        // Stopped, or out of time, before the last line: half an exchange is not a take.
+        if (reply && turn < v.lines.length - 1) { busy = false; turn = 0; notice = t('replyNotAll'); draw(); return; }
+        if (!disposed) finish(chunks, type, { muted, marks, stopAt }); // busy until that is done
       };
       rec.start();
     } catch {
@@ -235,6 +260,7 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
     }
     recStart = Date.now();
     recording = true;
+    stayAwake(mine);
     if (voiceOn) { mutedFrom = 0; settle(sayNo); }
     draw();
     timer = setInterval(() => {
@@ -245,7 +271,7 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
   }
 
   function chooseBox(id) {
-    const btn = (val, label) => h('button', { type: 'button', class: `btn btn-ghost small check-${val}`, 'aria-pressed': String(answers[id] === val), onclick: () => { answers[id] = val; changed(); } }, label);
+    const btn = (val, label) => h('button', { type: 'button', class: `btn btn-ghost small check-${val}`, 'data-f': `${id}-${val}`, 'aria-pressed': String(answers[id] === val), onclick: () => { answers[id] = val; changed(); } }, label);
     return h('div', { class: 'voice-check' }, h('p', { class: 'voice-check-q' }, t(`voice_check_${id}`)), h('div', { class: 'row' }, btn(true, t('voiceYes')), btn(false, t('voiceNotYet'))));
   }
 
@@ -256,7 +282,7 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
       out.push(h('div', { class: 'reply-line' },
         h('p', { class: 'reply-who' }, t('replyThey')),
         h('p', { class: 'reply-text', lang: app.lang }, v.lines[i]),
-        i === turn && voiceSupported ? h('button', { type: 'button', class: 'btn btn-ghost small reply-hear', disabled: speaking, onclick: hear }, ico('volume-2'), ' ', t('replyHear')) : null));
+        i === turn && voiceSupported ? h('button', { type: 'button', class: 'btn btn-ghost small reply-hear', 'data-f': 'hear', 'aria-disabled': speaking ? 'true' : null, onclick: hear }, ico('volume-2'), ' ', t('replyHear')) : null));
       const now = i === turn && !analysis && !said;
       out.push(h('div', { class: `reply-turn${now && recording ? ' reply-on' : ''}` },
         h('p', { class: 'reply-who' }, t('replyYou')),
@@ -267,18 +293,18 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
 
   function controls() {
     const last = turn >= v.lines.length - 1;
-    const next = (cls) => h('button', { type: 'button', class: `btn ${cls} reply-next`, onclick: nextLine }, t('replyNext'));
+    const next = (cls) => h('button', { type: 'button', class: `btn ${cls} reply-next`, 'data-f': 'next', onclick: nextLine }, t('replyNext'));
     const out = [];
     if (recording) {
       timerText = h('span', {}, `${Math.floor(Math.max(0, elapsed() - mutedSeconds()))} / ${v.seconds} s`);
       out.push(h('p', { class: 'voice-timer', role: 'timer' }, ico('mic'), ' ', timerText),
         last ? null : next('btn-primary btn-big'),
-        h('button', { type: 'button', class: `btn ${last ? 'btn-primary btn-big' : 'btn-ghost small'} reply-end`, onclick: stopRecorder }, ico('square'), ' ', t('replyEnd')));
-    } else if (tier === 'full' && !analysis) {
-      out.push(h('button', { type: 'button', class: 'btn btn-primary btn-big', onclick: record }, ico('mic'), ' ', t('replyStart')));
+        h('button', { type: 'button', class: `btn ${last ? 'btn-primary btn-big' : 'btn-ghost small'} reply-end`, 'data-f': 'main', onclick: stopRecorder }, ico('square'), ' ', t(last ? 'replyEnd' : 'voiceStop')));
+    } else if (tier === 'full' && !analysis && !busy) {
+      out.push(h('button', { type: 'button', class: 'btn btn-primary btn-big', 'data-f': 'main', onclick: record }, ico('mic'), ' ', t('replyStart')));
     } else if (tier === 'self' && !said) {
       out.push(h('p', { class: 'muted small' }, t('voiceSelfNote')),
-        last ? h('button', { type: 'button', class: 'btn btn-primary btn-big', onclick: () => { said = true; changed(); } }, t('voiceSaidIt')) : next('btn-primary btn-big'));
+        last ? h('button', { type: 'button', class: 'btn btn-primary btn-big', 'data-f': 'main', onclick: () => { said = true; changed(); } }, t('voiceSaidIt')) : next('btn-primary btn-big'));
     }
     return out.length ? h('div', { class: 'reply-controls' }, out) : null;
   }
@@ -296,12 +322,12 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
     } else if (recording) {
       timerText = h('span', {}, `${Math.floor(elapsed())} / ${v.seconds} s`);
       kids.push(h('p', { class: 'voice-timer', role: 'timer' }, ico('mic'), ' ', timerText),
-        h('button', { type: 'button', class: 'btn btn-primary btn-big', onclick: stopRecorder }, ico('square'), ' ', t('voiceStop')));
+        h('button', { type: 'button', class: 'btn btn-primary btn-big', 'data-f': 'main', onclick: stopRecorder }, ico('square'), ' ', t('voiceStop')));
     } else if (tier === 'full' && !analysis) {
-      kids.push(h('button', { type: 'button', class: 'btn btn-primary btn-big', onclick: record }, ico('mic'), ' ', t('voiceRecord')));
+      kids.push(h('button', { type: 'button', class: 'btn btn-primary btn-big', 'data-f': 'main', onclick: record }, ico('mic'), ' ', t('voiceRecord')));
     } else if (tier === 'self' && !said) {
       kids.push(h('p', { class: 'muted small' }, t('voiceSelfNote')),
-        h('button', { type: 'button', class: 'btn btn-primary btn-big', onclick: () => { said = true; changed(); } }, t('voiceSaidIt')));
+        h('button', { type: 'button', class: 'btn btn-primary btn-big', 'data-f': 'main', onclick: () => { said = true; changed(); } }, t('voiceSaidIt')));
     }
     if (analysis) {
       kids.push(takeStrip(analysis, t));
@@ -314,7 +340,7 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
         h('ul', { class: 'voice-facts' }, cmp.map((c) => h('li', {}, t(`voice_cmp_${c.key}_${c.change}`))))));
       else if (v.compare !== 'none') kids.push(h('p', { class: 'muted small' }, t('voiceFirstTake')));
       if (url) kids.push(h('audio', { class: 'voice-audio', controls: true, src: url, 'aria-label': t('voiceListen') }));
-      kids.push(h('button', { type: 'button', class: 'btn btn-ghost small', onclick: () => { analysis = null; if (reply) { turn = 0; said = false; } dropUrl(); changed(); } }, t('voiceAgain')));
+      kids.push(h('button', { type: 'button', class: 'btn btn-ghost small', 'data-f': 'again', onclick: () => { analysis = null; if (reply) { if (speaking) { stopVoice(); settle(sayNo); } turn = 0; said = false; } dropUrl(); changed(); } }, t('voiceAgain')));
       // Too little voice to count (a quiet mic, a far phone): say so, and let him go on by saying it aloud.
       if (!voiceDone(analysis, said)) {
         kids.push(h('p', { class: 'notice', role: 'status' }, t('voiceTooQuiet')),
@@ -322,7 +348,15 @@ export function voicePart(app, { lessonId, part, onChange = () => {} }) {
       }
     }
     if (voiceDone(analysis, said)) kids.push(h('div', { class: 'voice-checks' }, h('h3', { class: 'small' }, t('voiceCheckTitle')), v.check.map(chooseBox)));
+    // The card is drawn anew: the keyboard or screen reader stays on the same button, or goes to the main one.
+    const active = document.activeElement;
+    const at = active && active !== root && body.contains(active) ? active.getAttribute('data-f') : null;
     body.replaceChildren(...kids);
+    if (at) {
+      const all = [...body.querySelectorAll('[data-f]')];
+      const to = all.find((b) => b.getAttribute('data-f') === at) || all.find((b) => b.getAttribute('data-f') === 'main') || root;
+      to.focus({ preventScroll: true });
+    }
   }
 
   draw();
diff --git a/styles.css b/styles.css
index 47238bab7..75c4880ba 100644
--- a/styles.css
+++ b/styles.css
@@ -2033,5 +2033,6 @@ button.order-slot.locked { cursor: default; opacity: 0.75; }
 .reply-state { margin: 4px 0 0; color: var(--muted); }
 .reply-on .reply-state { color: var(--ink); }
 .reply-hear { min-height: 44px; }
+.reply-hear[aria-disabled] { opacity: 0.55; cursor: default; }
 .reply-controls { display: flex; flex-direction: column; align-items: stretch; gap: 8px; margin: 8px 0; }
 .reply-controls p { margin: 0; }
diff --git a/tests/voicepart.test.js b/tests/voicepart.test.js
index 0d5a8c631..d19b5fdaa 100644
--- a/tests/voicepart.test.js
+++ b/tests/voicepart.test.js
@@ -82,4 +82,6 @@ test('validator: reply takes 1 to 3 plain lines of at most 160 characters and no
   const meta = { id: 'speak.words', lessons: ['speak.words.ask'] };
   assert.deepEqual(checkVoiceModule(file(2), file(2), meta), []);
   assert.ok(checkVoiceModule(file(2), file(1), meta).some((m) => m.includes('differ in number')));
+  const free = { lessons: [{ id: 'speak.words.ask', parts: [{ id: 'r', voice: { kind: 'free', seconds: 60, measure: ['pauses'], check: ['heldLine'] } }] }] };
+  assert.ok(checkVoiceModule(file(2), free, meta).some((m) => m.includes('kind differs')));
 });
diff --git a/tests/voicereply.test.js b/tests/voicereply.test.js
index 6cf42cf60..8c75bd6e3 100644
--- a/tests/voicereply.test.js
+++ b/tests/voicereply.test.js
@@ -10,7 +10,7 @@ import { defaultState } from '../src/core/storage.js';
 import { analyseTake } from '../src/core/voicestats.js';
 import { cutWindows, replyTake } from '../src/core/voicelog.js';
 
-installFakeDom();
+const { FakeElement } = installFakeDom();
 
 const SR = 16000;
 const tone = (x, from, to, amp = 0.3) => { for (let i = Math.round(from * SR); i < to * SR && i < x.length; i++) x[i] = amp * Math.sin(2 * Math.PI * 200 * (i / SR)); };
@@ -47,10 +47,11 @@ const env = {};
 function reset() { Object.assign(env, { tracks: [], recorders: [], samples: null, gumDelay: 0, deny: false, synth: [], cancelled: 0, speaking: false, autoEnd: false, clock: 0 }); }
 reset();
 class FakeTrack {
-  constructor() { this.enabled = true; this.readyState = 'live'; this.listeners = []; }
+  constructor() { this.enabled = true; this.readyState = 'live'; this.listeners = { ended: [], mute: [] }; }
   stop() { this.readyState = 'ended'; }
-  addEventListener(type, fn) { if (type === 'ended') this.listeners.push(fn); }
-  lose() { this.readyState = 'ended'; for (const fn of this.listeners) fn(); }
+  addEventListener(type, fn) { this.listeners[type].push(fn); }
+  lose() { this.readyState = 'ended'; for (const fn of this.listeners.ended) fn(); }
+  silence() { this.muted = true; for (const fn of this.listeners.mute) fn(); }
 }
 class FakeRecorder {
   constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; env.recorders.push(this); }
@@ -58,7 +59,7 @@ class FakeRecorder {
   stop() { this.state = 'inactive'; setTimeout(() => { this.ondataavailable({ data: new Blob([new Uint8Array(8)]) }); this.onstop(); }, 1); }
 }
 class FakeCtx {
-  async decodeAudioData() { const d = env.samples; return { sampleRate: SR, getChannelData: () => d }; }
+  async decodeAudioData() { const d = env.samples; return { sampleRate: SR, duration: d.length / SR, getChannelData: () => d }; }
   close() { return Promise.resolve(); }
 }
 Object.assign(globalThis.window, {
@@ -176,7 +177,7 @@ test('a whole exchange: one recording, the read line muted and cut out, delays s
 test('"Done" while the phone is still reading stops the voice', async () => {
   reset();
   env.samples = quiet(3);
-  const vp = mk();
+  const vp = mk(mkApp(), LINES.slice(0, 1));
   btn(vp, t('replyStart')).click();
   await wait(10);
   btn(vp, t('replyHear')).click();
@@ -187,7 +188,7 @@ test('"Done" while the phone is still reading stops the voice', async () => {
   vp.cleanup();
 });
 
-for (const [name, lose] of [['the app goes to the background', () => hidden()], ['the microphone track ends (a call)', () => env.tracks[0].lose()]]) {
+for (const [name, lose] of [['the app goes to the background', () => hidden()], ['the microphone track ends (a call)', () => env.tracks[0].lose()], ['the phone silences the microphone (a call)', () => env.tracks[0].silence()]]) {
   test(`${name}: microphone and voice stop, nothing is kept, he can start again`, async () => {
     reset();
     env.samples = quiet(3);
@@ -272,3 +273,216 @@ test('a browser without a voice: no button to hear, the rest is the same', async
   const out = execFileSync(process.execPath, ['--input-type=module', '-e', code], { cwd: new URL('..', import.meta.url), encoding: 'utf8' }).trim().split('\n');
   assert.deepEqual(out, ['replyNext', 'voiceSaidIt']);
 });
+
+test('stopped before the last line: half an exchange is thrown away, also when he spoke enough', async () => {
+  reset();
+  env.samples = quiet(6); tone(env.samples, 0.5, 5);
+  const app = mkApp();
+  const vp = mk(app);
+  btn(vp, t('replyStart')).click();
+  await wait(10);
+  assert.equal(btn(vp, t('replyEnd')), undefined, 'no "Done" before the last line');
+  btn(vp, t('voiceStop')).click();
+  await wait(30);
+  assert.equal(app.state.voiceLog.length, 0);
+  assert.equal(env.tracks[0].readyState, 'ended');
+  assert.ok(vp.el.textContent.includes(STRINGS.nl.replyNotAll));
+  assert.equal(vp.el.querySelector('.voice-checks'), null);
+  assert.ok(btn(vp, t('replyStart')));
+  vp.cleanup();
+});
+
+test('the screen is kept on during a take and let go after it, after leaving and when the lock comes late', async () => {
+  reset();
+  const locks = [];
+  let delay = 0;
+  navigator.wakeLock = { request: async () => { if (delay) await wait(delay); const l = { held: true, async release() { this.held = false; } }; locks.push(l); return l; } };
+  try {
+    env.samples = quiet(3);
+    const vp = mk(mkApp(), LINES.slice(0, 1));
+    btn(vp, t('replyStart')).click();
+    await wait(10);
+    assert.deepEqual(locks.map((l) => l.held), [true]);
+    btn(vp, t('replyEnd')).click();
+    await wait(30);
+    assert.deepEqual(locks.map((l) => l.held), [false]);
+    vp.cleanup();
+    delay = 20;
+    const vp2 = mk();
+    btn(vp2, t('replyStart')).click();
+    await wait(10);
+    vp2.cleanup();
+    await wait(40);
+    assert.deepEqual(locks.map((l) => l.held), [false, false]);
+    delay = 0;
+    // every voice part, not only reply
+    const plain = voicePart(mkApp(), { lessonId: 'l', part: { id: 'p', voice: { kind: 'free', seconds: 60, measure: ['pauses'], check: ['calmPace'] } } });
+    btn(plain, t('voiceRecord')).click();
+    await wait(10);
+    assert.equal(locks[2].held, true);
+    plain.cleanup();
+    await wait(5);
+    assert.equal(locks[2].held, false);
+  } finally { delete navigator.wakeLock; }
+});
+
+test('a recorder that starts late: the read stretch is cut where it is in the sound', async () => {
+  reset();
+  const app = mkApp();
+  const vp = mk(app, LINES.slice(0, 1));
+  btn(vp, t('replyStart')).click();
+  await wait(1000);
+  const from = 1.0;
+  btn(vp, t('replyHear')).click();
+  await wait(400);
+  env.speaking = false; env.synth.at(-1).onend();
+  await wait(ECHO_TAIL_MS + 60);
+  const to = 1.0 + 0.4 + ECHO_TAIL_MS / 1000;
+  await wait(1000);
+  // The sound lacks its first 0.5 s: everything sits 0.5 s earlier than the clock says.
+  const late = 0.5;
+  const x = quiet(to + 1.06 - late);
+  tone(x, from - late + 0.05, to - late - 0.05, 0.9); // in the muted stretch: must be cut
+  tone(x, to - late + 0.2, to - late + 0.9); // his answer, 0.2 s after the microphone came back
+  env.samples = x;
+  btn(vp, t('replyEnd')).click();
+  await wait(40);
+  const take = app.state.voiceLog[0];
+  assert.ok(Math.abs(take.stats.voiced - 0.7) <= 0.1, `only his answer: ${take.stats.voiced}`);
+  assert.match(vp.el.textContent, /Antwoord 1: je begon na 0,[1-3] seconden/);
+  vp.cleanup();
+});
+
+test('a phone that cannot read the line says so; the lines are there to read', async () => {
+  reset();
+  const vp = mk();
+  btn(vp, t('replyHear')).click();
+  env.speaking = false;
+  env.synth.at(-1).onerror();
+  await wait(5);
+  await wait(ECHO_TAIL_MS + 50);
+  assert.ok(vp.el.textContent.includes(STRINGS.nl.replyNoVoice));
+  btn(vp, t('replyHear')).click();
+  assert.ok(!vp.el.textContent.includes(STRINGS.nl.replyNoVoice));
+  vp.cleanup();
+});
+
+test('a voice this part did not start is stopped as well before the microphone listens', async () => {
+  reset();
+  const vp = mk();
+  env.speaking = true;
+  btn(vp, t('replyStart')).click();
+  await wait(20);
+  assert.equal(env.speaking, false);
+  assert.equal(env.recorders[0].enabledAtStart, false);
+  vp.cleanup();
+});
+
+test('while the take is being worked out there is no second Start', async () => {
+  reset();
+  env.samples = quiet(3);
+  const decode = FakeCtx.prototype.decodeAudioData;
+  FakeCtx.prototype.decodeAudioData = async function slow() { await wait(60); return decode.call(this); };
+  try {
+    const vp = mk(mkApp(), LINES.slice(0, 1));
+    btn(vp, t('replyStart')).click();
+    await wait(10);
+    btn(vp, t('replyEnd')).click();
+    await wait(10);
+    btn(vp, t('replyHear')).click(); // draws the card again
+    assert.equal(btn(vp, t('replyStart')), undefined);
+    await wait(90);
+    assert.ok(vp.el.querySelector('.take-strip'));
+    vp.cleanup();
+  } finally { FakeCtx.prototype.decodeAudioData = decode; }
+});
+
+test('the keyboard keeps its place when the card is drawn again', async () => {
+  reset();
+  FakeElement.prototype.contains = function contains(n) { for (let x = n; x; x = x.parentNode) if (x === this) return true; return false; };
+  FakeElement.prototype.focus = function focus() { document.activeElement = this; };
+  try {
+    const vp = mk();
+    const press = (label) => { const b = btn(vp, label); b.focus(); b.click(); };
+    const on = () => document.activeElement.textContent.trim();
+    press(t('replyStart'));
+    await wait(10);
+    assert.equal(on(), t('voiceStop'), 'Start is gone: the main button');
+    press(t('replyNext'));
+    assert.equal(on(), t('replyNext'));
+    press(t('replyHear'));
+    assert.equal(on(), t('replyHear'));
+    assert.ok(vp.el.contains(document.activeElement), 'the button on the page, not the old one');
+    vp.cleanup();
+  } finally { delete FakeElement.prototype.contains; FakeElement.prototype.focus = function focus() {}; document.activeElement = null; }
+});
+
+test('left while the microphone is still being asked for: the late stream is closed, nothing listens on', async () => {
+  reset();
+  env.gumDelay = 20;
+  const before = (document.listeners.visibilitychange || []).length;
+  const vp = mk();
+  assert.equal(document.listeners.visibilitychange.length, before + 1);
+  btn(vp, t('replyStart')).click();
+  vp.cleanup();
+  assert.equal(document.listeners.visibilitychange.length, before);
+  await wait(50);
+  assert.equal(env.tracks[0].readyState, 'ended');
+  assert.equal(env.recorders.length, 0);
+});
+
+test('hidden, or the recorder stopping by itself on a lost track: a full exchange is still thrown away', async () => {
+  for (const lose of [() => hidden(), () => { env.tracks[0].readyState = 'ended'; env.recorders[0].stop(); }]) {
+    reset();
+    env.samples = quiet(6); tone(env.samples, 0.5, 5);
+    const app = mkApp();
+    const vp = mk(app, LINES.slice(0, 1));
+    btn(vp, t('replyStart')).click();
+    await wait(10);
+    lose();
+    await wait(40);
+    assert.equal(app.state.voiceLog.length, 0);
+    assert.equal(vp.el.querySelector('.take-strip'), null);
+    assert.ok(vp.el.textContent.includes(STRINGS.nl.voiceStopped));
+    vp.cleanup();
+  }
+});
+
+test('"Next line" while the phone reads: the voice stops, and the microphone waits for the new silence only', async () => {
+  reset();
+  const vp = mk();
+  btn(vp, t('replyStart')).click();
+  await wait(10);
+  btn(vp, t('replyHear')).click();
+  env.speaking = false; env.synth.at(-1).onend(); // the silence after it runs
+  await wait(ECHO_TAIL_MS - 200);
+  btn(vp, t('replyNext')).click();
+  await wait(300); // the first silence would be over by now
+  assert.equal(env.tracks[0].enabled, false);
+  await wait(ECHO_TAIL_MS - 200);
+  assert.equal(env.tracks[0].enabled, true);
+  btn(vp, t('replyHear')).click();
+  assert.equal(env.speaking, true);
+  btn(vp, t('replyNext')).click();
+  assert.equal(env.speaking, false);
+  assert.equal(env.tracks[0].enabled, false);
+  vp.cleanup();
+});
+
+test('the time limit stops the take, and the time the phone reads does not count', async () => {
+  reset();
+  env.samples = quiet(3);
+  const one = part(LINES.slice(0, 1));
+  one.voice.seconds = 1;
+  const vp = voicePart(mkApp(), { lessonId: 'speak.words.ask', part: one });
+  btn(vp, t('replyStart')).click();
+  await wait(10);
+  btn(vp, t('replyHear')).click();
+  await wait(1400);
+  assert.equal(env.recorders[0].state, 'recording');
+  env.speaking = false; env.synth.at(-1).onend();
+  await wait(ECHO_TAIL_MS + 1400);
+  assert.equal(env.recorders[0].state, 'inactive');
+  assert.equal(env.tracks[0].readyState, 'ended');
+  vp.cleanup();
+});
```
