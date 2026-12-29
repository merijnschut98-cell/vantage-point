// The voice log of the speaking modules (pilot): one small record per recorded take, kept in the state
// so he can compare with his own earlier takes. Numbers only (the summary of voicestats.js). No audio
// is ever stored here, synced or sent; the take itself lives only in the part that recorded it.
export const VOICE_LOG_CAP = 200;
export const VOICE_MIN_SECONDS = 3; // a take with this much sound counts as done

const MAX_TS = 8.64e15; // the last moment a Date can hold
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const STAT_KEYS = ['seconds', 'voiced', 'phonation', 'pauses', 'longPauses', 'meanPause', 'phrases', 'medianPhrase', 'rate', 'pitchHz', 'pitchRange', 'falling', 'rising', 'volSpread', 'endDrop'];
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const cleanStats = (s) => Object.fromEntries(STAT_KEYS.map((k) => [k, num(isObj(s) ? s[k] : null)]));

function cleanTake(t) {
  if (!isObj(t) || !(num(t.ts) > 0 && t.ts <= MAX_TS) || typeof t.lessonId !== 'string' || typeof t.partId !== 'string' || !isObj(t.stats)) return null;
  const out = { ts: t.ts, lessonId: t.lessonId.slice(0, 80), partId: t.partId.slice(0, 40), kind: typeof t.kind === 'string' ? t.kind.slice(0, 12) : 'free', lang: t.lang === 'en' ? 'en' : 'nl', stats: cleanStats(t.stats) };
  if (t.baseline === true) out.baseline = true;
  return out;
}

// One take is one moment in one part: two devices can record in the same millisecond, never in the same part.
export const takeKey = (t) => `${t.ts}|${t.lessonId}|${t.partId}`;

// A list that is safe to keep: well-formed takes only, each once (the first copy wins), newest first,
// at most VOICE_LOG_CAP. Cleaning comes before the cap, so junk can never push a good take out.
export function cleanVoiceLog(v) {
  if (!Array.isArray(v)) return [];
  const seen = new Map();
  for (const t of v.map(cleanTake)) if (t && !seen.has(takeKey(t))) seen.set(takeKey(t), t);
  return [...seen.values()].sort((a, b) => b.ts - a.ts).slice(0, VOICE_LOG_CAP);
}

export function addTake(state, take) {
  return { ...state, voiceLog: cleanVoiceLog([take, ...(state.voiceLog || [])]) };
}

// The latest earlier take of the same kind of exercise (kind, optionally one lesson and one part), or null.
export function lastTake(state, { kind, lessonId = null, partId = null, before = Infinity } = {}) {
  return (state.voiceLog || []).find((t) => t.kind === kind && t.ts < before && (!lessonId || t.lessonId === lessonId) && (!partId || t.partId === partId)) || null;
}

// The latest take that was read from the fixed baseline text.
export const baselineTake = (state) => (state.voiceLog || []).find((t) => t.baseline) || null;

// What moved against his own earlier take. Never a pass or fail, only up, down or about the same.
const STEP = { pauses: 1, medianPhrase: 0.15, rate: 0.1, pitchRange: 1.5, volSpread: 2, endDrop: 2 };
const RELATIVE = new Set(['medianPhrase', 'rate']);
export function compareTakes(prev, cur) {
  if (!isObj(prev) || !isObj(cur)) return [];
  const out = [];
  for (const [key, step] of Object.entries(STEP)) {
    const a = num(prev[key]); const b = num(cur[key]);
    if (a === null || b === null) continue;
    const diff = RELATIVE.has(key) ? (a ? (b - a) / a : 0) : b - a;
    out.push({ key, change: Math.abs(diff) < step ? 'same' : diff > 0 ? 'up' : 'down', from: a, to: b });
  }
  return out;
}

// What this phone can do. 'full': record, analyse and play back, all on the device. 'self': say it aloud and
// check yourself (no secure page, no microphone API, no recorder or no audio decoding).
export function captureTier(env) {
  const e = env || {};
  return e.secure && e.getUserMedia && e.MediaRecorder && e.AudioContext ? 'full' : 'self';
}

// A voice part is done with three seconds of sound, or when he says he did it out loud. Never a number target.
export function voiceDone(analysis, said) {
  return Boolean(said) || Boolean(analysis && analysis.voicedSeconds >= VOICE_MIN_SECONDS);
}

// The lines that show a take, one per measure the part asks for, as [key, ...numbers]. A measure that could
// not be read from this take (no clear pitch, nothing to count) is left out rather than shown as zero.
const r1 = (v) => Math.round(v * 10) / 10;
export function voiceFacts(a, measures) {
  if (!a) return [];
  const out = [];
  for (const m of measures || []) {
    if (m === 'pauses') out.push(['pauses', a.pauses.count, a.pauses.long]);
    else if (m === 'pace' && a.syllableRate !== null && a.syllableRate !== undefined) out.push(['pace', r1(a.syllableRate)]);
    else if (m === 'phrases' && a.phrases.count) out.push(['phrases', a.phrases.count, r1(a.phrases.medianSec)]);
    else if (m === 'pitch' && a.pitch) out.push(['pitch', r1(a.pitch.rangeSt)]);
    else if (m === 'volume' && a.volume) out.push(['volume', r1(a.volume.spreadDb), a.phraseEndDropDb === null ? null : r1(a.phraseEndDropDb)]);
    else if (m === 'endings' && a.endings.falling + a.endings.rising + a.endings.flat) out.push(['endings', a.endings.falling, a.endings.rising, a.endings.flat]);
    else if (m === 'phonation') out.push(['phonation', Math.round(a.phonation * 100)]);
  }
  return out;
}

// The text to read aloud, split for drawing: a bar "|" is a pause mark, **words** are the key to slow down on.
export function parseVoiceText(text) {
  const out = [];
  for (const chunk of String(text || '').split(/(\*\*[^*]+\*\*|\|)/)) {
    if (!chunk) continue;
    if (chunk === '|') out.push({ type: 'bar' });
    else if (chunk.startsWith('**')) out.push({ type: 'bold', text: chunk.slice(2, -2) });
    else out.push({ type: 'text', text: chunk });
  }
  return out;
}

// ---- Reply: one recording with several turns (the other person's line, then his answer) ----

// Takes the stretches in which the phone read a line aloud ([from, to] in seconds of the recording, the
// microphone was muted then) out of the samples, before anything is measured. at(t) gives the place of a
// moment of the recording in what is left.
export function cutWindows(samples, sampleRate, windows = []) {
  const n = samples.length;
  const spans = [];
  for (const [a, b] of [...windows].sort((x, y) => x[0] - y[0])) {
    const from = Math.max(0, Math.min(n, Math.round(a * sampleRate)));
    const to = Math.max(from, Math.min(n, Math.round(b * sampleRate)));
    const last = spans[spans.length - 1];
    if (last && from <= last[1]) last[1] = Math.max(last[1], to); else spans.push([from, to]);
  }
  const out = new Float32Array(n - spans.reduce((sum, [a, b]) => sum + (b - a), 0));
  let pos = 0; let w = 0;
  for (const [a, b] of spans) { out.set(samples.subarray(pos, a), w); w += a - pos; pos = b; }
  out.set(samples.subarray(pos), w);
  const at = (t) => {
    let gone = 0;
    for (const [a, b] of spans) gone += Math.max(0, Math.min(t * sampleRate, b) - a);
    return Math.max(0, t - gone / sampleRate);
  };
  return { samples: out, at };
}

// The analysis of a reply take, turned into numbers about his own answers. marks: when each line appeared;
// read: where the phone read a line (both in seconds of the cut recording). delays: per turn the seconds
// from the line (or from the end of the reading) to his first sound, null when no answer was heard. A
// silence that runs into the next turn is waiting for his turn, not a pause of his, so it is not counted.
// cutIn: a line came through his sentence; if he simply talked on, he waited 0 seconds.
export function replyTake(a, marks, read = [], cutIn = false) {
  const delays = marks.map((m, i) => {
    if (cutIn && i === 1 && a.segments.some(([from, to]) => from < m - 0.1 && to > m + 0.3)) return 0;
    const next = i + 1 < marks.length ? marks[i + 1] : Infinity;
    const first = a.segments.find(([from]) => from >= m - 0.1 && from < next);
    if (!first) return null;
    const since = Math.max(m, ...read.filter((r) => r > m && r <= first[0] + 0.1));
    return r1(Math.max(0, first[0] - since));
  });
  const gaps = [];
  for (let i = 1; i < a.segments.length; i++) {
    const [prev, end] = a.segments[i - 1];
    const [start] = a.segments[i];
    if (!marks.some((m) => m > prev && m <= start + 0.1)) gaps.push(start - end);
  }
  const talking = a.seconds - delays.reduce((sum, d) => sum + (d || 0), 0);
  return {
    delays,
    analysis: {
      ...a,
      phonation: talking > 0 ? Math.min(1, a.voicedSeconds / talking) : a.phonation,
      pauses: { count: gaps.length, long: gaps.filter((g) => g >= 0.995).length, meanSec: gaps.length ? gaps.reduce((x, y) => x + y, 0) / gaps.length : null },
    },
  };
}
