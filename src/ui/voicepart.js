// The voice part of a speaking lesson: read or say something aloud, see a plain picture of the take, listen
// back, compare with his own earlier take, and check yourself. Everything stays on the device: the take
// is recorded with the microphone, decoded and analysed here (core/voicestats.js), played back from a
// local blob and thrown away when the part is left. Only a handful of numbers go to the voice log.
// A reply part is a short exchange: the other person's line, his answer, the next line, one recording for
// the whole. The phone may read a line aloud; the microphone is muted while it does, and that stretch is
// cut out before anything is measured.
// Optional on a reply: earFirst (he hears a line and reads it only after his answer, or when he asks for the text or
// the phone cannot speak), cutIn (seconds of his first answer after which the second line comes by itself), after
// (a short text, shown after his take: what was in the lines).
// No speech recognition runs in this part. It never fails on a number: it is done with a take of three
// seconds of sound (or "I said it out loud") and the self-check.
import { h } from './dom.js';
import { ico } from './icons.js';
import { analyseTake, summarise } from '../core/voicestats.js';
import { addTake, lastTake, baselineTake, compareTakes, captureTier, voiceDone, voiceFacts, parseVoiceText, cutWindows, replyTake } from '../core/voicelog.js';
import { say, hush, voiceSupported, canSay } from '../core/voice.js';

// Silence kept after the phone's voice, so its echo and a slow speaker are not heard as him.
export const ECHO_TAIL_MS = 600;

// A line that came by itself: a tap in this time was meant for the button that stood there before.
const CUT_GUARD_MS = 700;
// While a take runs the next button stands where the last one stood: the second tap of a double tap is not for it.
export const TAP_GUARD_MS = 350;

export function captureEnv(win = typeof window !== 'undefined' ? window : {}, nav = typeof navigator !== 'undefined' ? navigator : {}) {
  return {
    secure: win.isSecureContext !== false,
    getUserMedia: Boolean(nav.mediaDevices && nav.mediaDevices.getUserMedia),
    MediaRecorder: typeof win.MediaRecorder === 'function',
    AudioContext: Boolean(win.AudioContext || win.webkitAudioContext),
  };
}

// A strip of the take: blocks for the phrases, gaps for the pauses. A picture, not a score.
export function takeStrip(analysis, t) {
  const NS = 'http://www.w3.org/2000/svg';
  const total = Math.max(1, analysis.seconds);
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 300 36');
  svg.setAttribute('class', 'take-strip');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', t('voiceStripLabel', analysis.phrases.count, analysis.pauses.count));
  const base = document.createElementNS(NS, 'rect');
  for (const [k, v] of Object.entries({ x: 0, y: 14, width: 300, height: 8, rx: 4, class: 'take-strip-bg' })) base.setAttribute(k, v);
  svg.appendChild(base);
  for (const [a, b] of analysis.segments) {
    const r = document.createElementNS(NS, 'rect');
    for (const [k, v] of Object.entries({ x: (a / total) * 300, y: 6, width: Math.max(2, ((b - a) / total) * 300), height: 24, rx: 5, class: 'take-strip-phrase' })) r.setAttribute(k, v);
    svg.appendChild(r);
  }
  return svg;
}

const NODE = { bar: () => h('span', { class: 'vt-bar', 'aria-label': '' }, '|'), bold: (p) => h('strong', { class: 'vt-key' }, p.text), text: (p) => p.text };
export const voiceTextNodes = (text) => parseVoiceText(text).map((p) => NODE[p.type](p));

// part: the lesson part ({id, voice:{kind, text?, lines?, seconds, measure, check, compare, baseline?}}).
// Returns { el, cleanup, isDone() }. onChange runs whenever the part becomes done or stops being done.
// piece: the module piece. Nothing of a take is kept, not even its numbers, and "Record again" starts afresh.
export function voicePart(app, { lessonId, part, onChange = () => {}, piece = false }) {
  const t = app.t;
  const v = part.voice;
  let tier = captureTier(captureEnv());
  let analysis = null;
  let said = false;
  let stream = null;
  let recorder = null;
  let timer = null;
  let url = null;
  let notice = '';
  const answers = {}; // self-check id -> true | false
  const reply = v.kind === 'reply';
  const root = h('section', { class: `card voice-part${reply ? ' voice-reply' : ''}`, tabindex: '-1' });
  // A reply card keeps one live region, so a screen reader hears each new line as it appears.
  const body = reply ? h('div', {}) : root;
  const live = reply ? h('p', { class: 'sr-only reply-live', 'aria-live': 'polite' }) : null;
  if (reply) root.append(body, live);
  let turn = 0; // the line on screen
  let heard = -1; // the last line the phone read out to the end
  let peek = -1; // the line he asked to read along with
  let reads = false; // he reads the lines: his choice before hearing anything, or the voice failed
  let cutAt = 0; // when a line came by itself
  let movedAt = 0; // when the buttons of a running take last changed places
  let speaking = false; // the phone's voice, or the silence kept after it
  let sayNo = 0; // only the latest reading may give the microphone back
  let recording = false;
  let recStart = 0;
  let mutedFrom = null; // recording time at which the microphone was muted
  let muted = []; // [from, to] in recording time
  let marks = [0]; // recording time at which each line appeared
  let timerText = null;
  let wakeLock = null; // keeps the screen on during a take: a dark screen hides the app and ends the take
  let stopAt = 0; // recording time at which the recorder was told to stop
  let epoch = 0; // raised when a take is thrown away, so a late stream or recorder is closed

  const isDone = () => voiceDone(analysis, said) && v.check.every((c) => c in answers);
  // disposed: the step was left. From then on nothing is drawn, logged or kept, and a stream or a decode
  // that finishes late is closed at once. busy: the microphone is being asked for or a take is running,
  // so a second tap on Record opens no second stream.
  let disposed = false;
  let busy = false;
  const stopTracks = (s) => { if (s) for (const tr of s.getTracks()) { try { tr.stop(); } catch { /* already stopped */ } } };
  const stopRecorder = () => {
    if (timer) { clearInterval(timer); timer = null; }
    if (recorder && recorder.state !== 'inactive') { stopAt = elapsed(); try { recorder.stop(); } catch { /* already stopped */ } }
  };
  const letSleep = () => { const w = wakeLock; wakeLock = null; if (w) Promise.resolve(w.release()).catch(() => {}); };
  const release = () => { stopRecorder(); stopTracks(stream); stream = null; letSleep(); };
  // Without a screen lock (an older browser, battery saver) the take still works.
  async function stayAwake(mine) {
    try {
      const w = await navigator.wakeLock.request('screen');
      if (disposed || mine !== epoch || !recording) await w.release(); else wakeLock = w;
    } catch { /* not available */ }
  }
  const elapsed = () => (Date.now() - recStart) / 1000;
  const mutedSeconds = () => muted.reduce((sum, [a, b]) => sum + b - a, 0) + (mutedFrom === null ? 0 : elapsed() - mutedFrom);
  const setMic = (on) => { if (stream) for (const tr of stream.getTracks()) tr.enabled = on; };
  const mute = () => { setMic(false); if (recording && mutedFrom === null) mutedFrom = elapsed(); };
  const unmute = () => { setMic(true); if (mutedFrom !== null) { muted.push([mutedFrom, elapsed()]); mutedFrom = null; } };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // The voice has been told to stop or has ended: wait until it is quiet, plus the echo, then listen again.
  async function settle(no) {
    for (let i = 0; i < 20 && window.speechSynthesis && window.speechSynthesis.speaking; i++) await wait(100);
    if (no !== sayNo || disposed) return;
    if (window.speechSynthesis && window.speechSynthesis.speaking) hush(); // still busy after two seconds
    await wait(ECHO_TAIL_MS);
    if (no !== sayNo || disposed) return;
    speaking = false;
    unmute();
    draw();
  }
  const byEar = () => reply && v.earFirst === true && !reads && canSay(app.lang);
  const readable = (i) => !byEar() || i < turn || i === peek || Boolean(analysis) || said;
  const stopVoice = () => { sayNo++; if (speaking) hush(); };
  // force: a line that is spoken without a tap on "Hear it", also over the end of an earlier reading.
  async function hear(force = false) {
    if ((speaking && !force) || disposed) return;
    const no = ++sayNo;
    speaking = true;
    notice = '';
    mute(); // before the first sound of the phone
    draw();
    const result = await say(v.lines[turn], app.lang);
    if (no !== sayNo || disposed) return;
    if (result === 'failed') notice = t('replyNoVoice');
    if (result === 'spoken') heard = turn;
    else { // no voice after all: the text, at once
      if (byEar()) { reads = true; notice = t('replyNoVoice'); draw(); }
      announce();
    }
    hush(); // say() also gives up after a while: the voice must really be off
    settle(no);
  }
  const restart = () => { turn = 0; heard = -1; peek = -1; }; // the whole exchange again, from the first line
  const announce = () => { live.textContent = `${t('replyThey')}: ${v.lines[turn]}`; };
  function readAlong() {
    if (heard !== turn && !speaking) reads = true; else peek = turn;
    draw();
  }
  // aloud: the phone says the line by itself, so a screen reader stays out of it.
  function nextLine(aloud = byEar()) {
    if (turn >= v.lines.length - 1) return;
    if (speaking) { stopVoice(); settle(sayNo); }
    turn++;
    notice = '';
    if (recording) { marks.push(elapsed()); movedAt = Date.now(); }
    draw();
    if (aloud) hear(true); else announce();
    showTurn();
  }
  // The other person cuts in: the second line, spoken, through his first answer.
  function cutIn() {
    nextLine(!reads && canSay(app.lang));
    cutAt = Date.now();
  }
  const settled = (fn) => () => { if (Date.now() - cutAt >= CUT_GUARD_MS && Date.now() - movedAt >= TAP_GUARD_MS) fn(); };
  // The line he answers comes to the top of the card, so it and the facts are on screen; the buttons stay in view
  // by themselves while he records (styles.css). Without recording: the buttons come into view, as they scroll along.
  function showTurn() {
    const card = recording && typeof root.closest === 'function' ? root.closest('.reel-card') : null;
    const line = [...body.querySelectorAll('.reply-line')].at(-1);
    if (card && line && line.getBoundingClientRect) { card.scrollTop += line.getBoundingClientRect().top - card.getBoundingClientRect().top - 12; return; }
    const controls = body.querySelector('.reply-controls');
    if (controls && controls.scrollIntoView) controls.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  // The phone was locked or sent to the background, or a call took the microphone: the voice and the
  // microphone stop and the half take is thrown away.
  function interrupt() {
    if (disposed) return;
    const was = speaking;
    stopVoice();
    speaking = false;
    // Still waiting for the permission: that stream is checked when it arrives.
    if (!busy || !stream) { if (was) draw(); return; }
    epoch++;
    busy = false;
    recording = false;
    release();
    restart();
    notice = t('voiceStopped');
    draw();
  }
  const onHidden = () => { if (document.visibilityState === 'hidden') interrupt(); };
  document.addEventListener('visibilitychange', onHidden);
  const dropUrl = () => { if (url) { URL.revokeObjectURL(url); url = null; } };
  const cleanup = () => { disposed = true; stopVoice(); speaking = false; document.removeEventListener('visibilitychange', onHidden); release(); dropUrl(); };
  const changed = () => { if (disposed) return; draw(); onChange(isDone()); };

  // The recording is decoded and analysed here, then thrown away except for the blob URL to listen back.
  async function finish(chunks, type, turns) {
    let ctx = null;
    try {
      const blob = new Blob(chunks, { type });
      const buf = await blob.arrayBuffer();
      if (disposed) return;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      ctx = new Ctx();
      const audio = await ctx.decodeAudioData(buf);
      if (disposed) return;
      let samples = audio.getChannelData(0);
      let cut = null;
      // What the phone itself said is taken out before anything is measured. A recorder that started late
      // holds less than the clock says: every moment moves forward by that much.
      if (reply) {
        const late = Math.min(2, Math.max(0, turns.stopAt - audio.duration));
        const shift = (at) => Math.max(0, at - late);
        turns = { cut: turns.cut, muted: turns.muted.map((w) => w.map(shift)), marks: turns.marks.map(shift) };
        cut = cutWindows(samples, audio.sampleRate, turns.muted);
        samples = cut.samples;
      }
      let result = analyseTake(samples, audio.sampleRate);
      if (result && reply) {
        const own = replyTake(result, turns.marks.map(cut.at), turns.muted.map(([a]) => cut.at(a)), turns.cut);
        result = { ...own.analysis, delays: own.delays };
      }
      dropUrl();
      url = URL.createObjectURL(blob);
      analysis = result;
      if (result) {
        // Compared with his own earlier take of this same part (the same text or task), never another one.
        const prior = v.compare === 'baseline' ? baselineTake(app.state) : v.compare === 'previous' ? lastTake(app.state, { kind: v.kind, lessonId, partId: part.id }) : null;
        result.previous = prior;
        if (!piece) app.setState(addTake(app.state, { ts: Date.now(), lessonId, partId: part.id, kind: v.kind, lang: app.lang, stats: summarise(result), ...(v.baseline ? { baseline: true } : {}) }));
      } else { notice = t('voiceTooShort'); restart(); }
    } catch {
      if (disposed) return;
      analysis = null; tier = 'self'; notice = t('voiceDecodeFail');
    } finally {
      busy = false;
      if (ctx) { try { Promise.resolve(ctx.close()).catch(() => {}); } catch { /* closed */ } }
    }
    changed();
  }

  async function record() {
    if (busy || disposed) return;
    busy = true;
    notice = '';
    const mine = epoch;
    let s;
    try {
      // Raw sound: the processing a phone applies for calls would hide exactly what we measure.
      s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch {
      if (mine !== epoch) return;
      busy = false; tier = 'self'; notice = t('voiceNoMic'); changed(); return;
    }
    if (disposed || mine !== epoch) { stopTracks(s); return; }
    if (document.visibilityState === 'hidden') { stopTracks(s); busy = false; draw(); return; }
    stream = s;
    // 'mute' is the phone silencing the microphone (a call), never our own muting.
    for (const tr of s.getTracks()) if (tr.addEventListener) for (const type of ['ended', 'mute']) tr.addEventListener(type, () => { if (mine === epoch && stream === s) interrupt(); });
    muted = []; mutedFrom = null; marks = [0]; turn = 0; cutAt = 0;
    // The phone still talking (he tapped "Hear it" first): the recording starts muted.
    const voiceOn = reply && (speaking || Boolean(window.speechSynthesis && window.speechSynthesis.speaking));
    if (voiceOn) { speaking = true; stopVoice(); setMic(false); }
    const chunks = [];
    let rec;
    try {
      rec = new MediaRecorder(s);
      recorder = rec;
      rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        if (mine !== epoch) return; // thrown away
        // A recorder that stops because its track was taken: not a take.
        if (s.getTracks().some((tr) => tr.readyState === 'ended') && !disposed) { interrupt(); return; }
        const type = rec.mimeType || 'audio/webm';
        if (mutedFrom !== null) { muted.push([mutedFrom, elapsed()]); mutedFrom = null; }
        recording = false;
        stopVoice(); speaking = false; // "Done" while the phone was still reading
        release();
        // Stopped, or out of time, before the last line: half an exchange is not a take.
        if (reply && turn < v.lines.length - 1) { busy = false; restart(); notice = t('replyNotAll'); draw(); return; }
        if (!disposed) finish(chunks, type, { muted, marks, stopAt, cut: cutAt > 0 }); // busy until that is done
      };
      rec.start();
    } catch {
      release(); busy = false; tier = 'self'; notice = t('voiceNoMic'); changed(); return;
    }
    recStart = Date.now();
    movedAt = recStart;
    recording = true;
    stayAwake(mine);
    if (voiceOn) mutedFrom = 0;
    if (byEar() && heard !== 0 && peek !== 0) hear(true); // he starts without having heard the line
    else if (voiceOn) settle(sayNo);
    draw();
    if (reply) showTurn();
    timer = setInterval(() => {
      const secs = elapsed() - mutedSeconds(); // the limit counts listening time only
      if (secs >= v.seconds) { stopRecorder(); return; }
      if (v.cutIn && turn === 0 && !speaking && secs >= v.cutIn) { cutIn(); return; }
      if (timerText) timerText.textContent = `${Math.floor(secs)} / ${v.seconds} s`;
    }, 250);
  }

  function chooseBox(id) {
    const btn = (val, label) => h('button', { type: 'button', class: `btn btn-ghost small check-${val}`, 'data-f': `${id}-${val}`, 'aria-pressed': String(answers[id] === val), onclick: () => { answers[id] = val; changed(); } }, label);
    return h('div', { class: 'voice-check' }, h('p', { class: 'voice-check-q' }, t(`voice_check_${id}`)), h('div', { class: 'row' }, btn(true, t('voiceYes')), btn(false, t('voiceNotYet'))));
  }

  // The exchange so far: the other person's lines on the left, his own turns on the right.
  function talk() {
    const out = [];
    for (let i = 0; i <= turn; i++) {
      out.push(h('div', { class: 'reply-line' },
        h('p', { class: 'reply-who' }, t('replyThey')),
        readable(i) ? h('p', { class: 'reply-text', lang: app.lang }, v.lines[i])
          : [h('p', { class: 'reply-ear' }, t('replyEarFirst')), h('p', { class: 'sr-only', lang: app.lang }, v.lines[i])],
        i === turn && voiceSupported ? h('button', { type: 'button', class: 'btn btn-quiet small reply-hear', 'data-f': 'hear', 'aria-disabled': speaking ? 'true' : null, onclick: () => hear() }, ico('volume-2'), ' ', t('replyHear')) : null,
        readable(i) ? null : h('button', { type: 'button', class: 'btn btn-quiet small reply-hear', 'data-f': 'read', onclick: readAlong }, t('replyRead'))));
      const now = i === turn && !analysis && !said;
      out.push(h('div', { class: `reply-turn${now && recording ? ' reply-on' : ''}` },
        h('p', { class: 'reply-who' }, t('replyYou')),
        h('p', { class: 'reply-state', role: now && recording ? 'status' : null }, now ? t(!recording ? 'replyAloud' : speaking ? 'replyWait' : 'replyNow') : t('replyAnswered'))));
    }
    return out;
  }

  function controls() {
    const last = turn >= v.lines.length - 1;
    const next = (cls) => h('button', { type: 'button', class: `btn ${cls} reply-next`, 'data-f': 'next', onclick: settled(nextLine) }, t('replyNext'));
    const out = [];
    // A phone that is going to speak by itself says so first.
    if (!recording && !busy && !analysis && !said && (byEar() || (v.cutIn && tier === 'full' && !reads && canSay(app.lang)))) out.push(h('p', { class: 'muted small' }, t('replyAloudNote')));
    if (recording) {
      timerText = h('span', {}, `${Math.floor(Math.max(0, elapsed() - mutedSeconds()))} / ${v.seconds} s`);
      out.push(h('p', { class: 'voice-timer', role: 'timer' }, ico('mic'), ' ', timerText),
        last ? null : next('btn-primary btn-big'),
        h('button', { type: 'button', class: `btn ${last ? 'btn-primary btn-big' : 'btn-quiet small'} reply-end`, 'data-f': 'main', onclick: settled(stopRecorder) }, ico('square'), ' ', t(last ? 'replyEnd' : 'voiceStop')));
    } else if (tier === 'full' && !analysis && !busy) {
      out.push(h('button', { type: 'button', class: 'btn btn-primary btn-big', 'data-f': 'main', onclick: record }, ico('mic'), ' ', t('replyStart')));
    } else if (tier === 'self' && !said) {
      out.push(h('p', { class: 'muted small' }, t('voiceSelfNote')),
        last ? h('button', { type: 'button', class: 'btn btn-primary btn-big', 'data-f': 'main', onclick: () => { said = true; changed(); } }, t('voiceSaidIt')) : next('btn-primary btn-big'));
    }
    return out.length ? h('div', { class: `reply-controls${recording ? ' reply-live-controls' : ''}` }, out) : null;
  }

  function draw() {
    if (disposed) return;
    // On the deck a swipe off the card ends the part: while a take runs, a finger on it is not a swipe.
    if (recording) root.setAttribute('data-no-swipe', '');
    else root.removeAttribute('data-no-swipe');
    const kids = [];
    if (reply) kids.push(...talk());
    // read, shadow: the words to say. reply, free: the facts to look at while he finds his own words.
    if (v.text && (reply || v.kind === 'free')) kids.push(h('div', { class: 'voice-notes' }, h('p', { class: 'reply-who' }, t('voiceNotes')), h('p', { lang: app.lang }, v.text)));
    else if (v.text) kids.push(h('p', { class: 'voice-text', lang: app.lang }, ...voiceTextNodes(v.text)));
    // During an exchange the buttons come first: he taps them while he talks.
    const privacy = h('p', { class: 'muted small voice-privacy' }, t('voicePrivacy'));
    if (!(reply && recording)) kids.push(privacy);
    if (notice) kids.push(h('p', { class: 'notice', role: 'status' }, notice));
    if (reply) {
      const c = controls();
      if (c) kids.push(c);
      if (recording) kids.push(privacy);
    } else if (recording) {
      timerText = h('span', {}, `${Math.floor(elapsed())} / ${v.seconds} s`);
      kids.push(h('p', { class: 'voice-timer', role: 'timer' }, ico('mic'), ' ', timerText),
        h('button', { type: 'button', class: 'btn btn-primary btn-big', 'data-f': 'main', onclick: stopRecorder }, ico('square'), ' ', t('voiceStop')));
    } else if (tier === 'full' && !analysis) {
      kids.push(h('button', { type: 'button', class: 'btn btn-primary btn-big', 'data-f': 'main', onclick: record }, ico('mic'), ' ', t('voiceRecord')));
    } else if (tier === 'self' && !said) {
      kids.push(h('p', { class: 'muted small' }, t('voiceSelfNote')),
        h('button', { type: 'button', class: 'btn btn-primary btn-big', 'data-f': 'main', onclick: () => { said = true; changed(); } }, t('voiceSaidIt')));
    }
    if (analysis) {
      kids.push(takeStrip(analysis, t));
      // How long he waited before each answer: information, never a mark.
      const waits = (analysis.delays || []).map((d, i) => (d === null ? ['beforeNone', i + 1] : ['before', i + 1, d]));
      const facts = [...waits, ...voiceFacts(analysis, v.measure)];
      if (facts.length) kids.push(h('ul', { class: 'voice-facts' }, facts.map(([k, ...n]) => h('li', {}, t(`voice_fact_${k}`, ...n)))));
      const cmp = analysis.previous ? compareTakes(analysis.previous.stats, summarise(analysis)) : [];
      if (cmp.length) kids.push(h('div', { class: 'voice-compare' }, h('p', { class: 'muted small' }, t(v.compare === 'baseline' ? 'voiceVsBase' : 'voiceVsPrev')),
        h('ul', { class: 'voice-facts' }, cmp.map((c) => h('li', {}, t(`voice_cmp_${c.key}_${c.change}`))))));
      else if (v.compare !== 'none') kids.push(h('p', { class: 'muted small' }, t('voiceFirstTake')));
      if (url) kids.push(h('audio', { class: 'voice-audio', controls: true, src: url, 'aria-label': t('voiceListen') }));
      kids.push(h('button', { type: 'button', class: 'btn btn-ghost small', 'data-f': 'again', onclick: () => { analysis = null; if (reply) { if (speaking) { stopVoice(); settle(sayNo); } restart(); said = false; } if (piece) { said = false; for (const id of Object.keys(answers)) delete answers[id]; } dropUrl(); changed(); } }, t('voiceAgain')));
      // Too little voice to count (a quiet mic, a far phone): say so, and let him go on by saying it aloud.
      if (!voiceDone(analysis, said)) {
        kids.push(h('p', { class: 'notice', role: 'status' }, t('voiceTooQuiet')),
          h('button', { type: 'button', class: 'btn btn-ghost small', onclick: () => { said = true; changed(); } }, t('voiceSaidIt')));
      }
    }
    if (reply && v.after && voiceDone(analysis, said)) kids.push(h('div', { class: 'voice-notes voice-after' }, h('p', { class: 'reply-who' }, t('replyAfter')), h('p', { lang: app.lang }, v.after)));
    if (voiceDone(analysis, said)) kids.push(h('div', { class: 'voice-checks' }, h('h3', { class: 'small' }, t('voiceCheckTitle')), v.check.map(chooseBox)));
    // The card is drawn anew: the keyboard or screen reader stays on the same button, or goes to the main one.
    const active = document.activeElement;
    const at = active && active !== root && body.contains(active) ? active.getAttribute('data-f') : null;
    body.replaceChildren(...kids);
    if (at) {
      const all = [...body.querySelectorAll('[data-f]')];
      const to = all.find((b) => b.getAttribute('data-f') === (at === 'read' ? 'hear' : at)) || all.find((b) => b.getAttribute('data-f') === 'main') || root;
      to.focus({ preventScroll: true });
    }
  }

  draw();
  return { el: root, cleanup, isDone };
}
