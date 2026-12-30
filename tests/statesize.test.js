import { test } from 'node:test';
import assert from 'node:assert/strict';
import { syncable } from '../src/core/sync.js';
import { defaultState, MEDAL_TIERS } from '../src/core/storage.js';
import { MODULES, ALL_SUBJECTS as SUBJECTS } from '../src/content/courses/index.js';
import { BADGES, FILMS_SEEN_CAP } from '../src/core/badges.js';
import { VOICE_LOG_CAP, cleanVoiceLog } from '../src/core/voicelog.js';
import { DRILLS } from '../src/core/progress.js';

// The database refuses a row over 8 MiB (supabase/migrations/20261221000100_progress_state_size.sql).
// This test shows how far a device with every list full stays from that limit.
// The caps: src/core/sync.js (history, sessions, prepped, seen intros and levels), course.js, voicelog.js,
// unclear.js, badges.js (FILMS_SEEN_CAP), and the maxlength of the inputs in src/ui.
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const words = (n) => 'praatje '.repeat(Math.ceil(n / 8)).slice(0, n);
const day = (i) => new Date(Date.UTC(2026, 0, 1) + i * 86400000).toISOString().slice(0, 10);
const TS = 1800000000000;
const LANGS = ['nl', 'en'];

// A spoken round of the longest drill (120 s, about 300 words) with the coach's answer.
const round = (i) => ({
  ts: TS + i, drill: 'boss', promptId: `opinion:${1000 + i}`, body: words(160),
  extra: { twists: [words(120)], words: ['fundament', 'kompas', 'vuurtoren'], twistsShown: [words(120)] },
  lang: 'nl', mode: 'speak', durationS: 120, selfFix: words(140), transcript: words(1700),
  metrics: { words: 300, wpm: 150, fillers: { eh: 9, 'zeg maar': 4, eigenlijk: 6, gewoon: 5, dus: 7 }, fillerCount: 31, fillerRate: 15.5, uniqueRatio: 0.47 },
  rating: 4, listen: { before: 3, after: 4 },
  coach: {
    scores: { clarity: 4, structure: 3, fluency: 4, vocabulary: 3 }, overall: 4,
    strength: words(200), improvement: words(200), stronger_version: words(1700),
    misheard: times(8, () => ({ heard: words(40), likely: words(40) })),
  },
  cleanRun: 42, modifier: 'endQuestion', xp: 40,
});

function fullState() {
  const state = defaultState();
  state.history = times(200, round);
  state.xp = 999999;
  state.streak = { count: 999, lastDay: day(400) };
  state.days = Object.fromEntries(times(730, (i) => [day(i), 12]));
  state.xpDays = Object.fromEntries(times(60, (i) => [day(i), 500]));
  state.freezes = 2;
  state.freezeLog = times(100, day);
  state.seen = Object.fromEntries(times(600, (i) => [`opinion:${1000 + i}`, TS + i]));
  state.drillLevels = Object.fromEntries(DRILLS.map((d) => [d, 5]));
  state.reviews = Object.fromEntries(LANGS.flatMap((l) => times(200, (i) => [`${l}|opinion:${1000 + i}`, { box: 4, due: day(i), drill: 'followUp', lang: l }])));
  state.voiceLog = cleanVoiceLog(times(VOICE_LOG_CAP, (i) => ({
    ts: TS + i, lessonId: 'speak.voice.pausing-and-phrasing', partId: 'baseline', kind: 'baseline', lang: 'nl', baseline: true,
    stats: Object.fromEntries(['seconds', 'voiced', 'phonation', 'pauses', 'longPauses', 'meanPause', 'phrases', 'medianPhrase', 'rate', 'pitchHz', 'pitchRange', 'falling', 'rising', 'volSpread', 'endDrop'].map((k) => [k, 123.456789])),
  })));
  state.events = times(200, (i) => ({
    id: `e${TS + i}`, type: 'presentation', date: day(i), text: words(120), topics: ['eng.quality', 'eng.maintenance'], share: true,
    reflection: { rating: 5, next: words(160), skills: ['frame', 'followUp', 'pressure', 'pause', 'other'] },
  }));
  state.friendAsks = Object.fromEntries(times(50, (i) => [`ask${10000 + i}`, { promptId: `opinion:${1000 + i}`, drill: 'followUp', ts: TS + i }]));
  state.friendRatings = Object.fromEntries(times(50, (i) => [`ask${10000 + i}`, { clear: 5, structured: 5, confident: 5, line: words(140), ts: TS + i }]));
  state.bests = { byDrill: Object.fromEntries(DRILLS.map((d) => [d, { fillerRate: { value: 1.2, ts: TS } }])), fillerRate: { value: 1.2, ts: TS }, longest: { value: 300, ts: TS }, cleanRun: { value: 80, ts: TS } };
  state.badges = Object.fromEntries(BADGES.map((b) => [b.id, TS]));
  state.milestones = BADGES.filter((b) => b.source === 'milestone').map((b) => b.id);
  state.filmsSeen = times(FILMS_SEEN_CAP, (i) => `eng.maintenance.film-number-${i}`);
  state.unclear = Object.fromEntries(times(500, (i) => [`nl|eng.maintenance.strategies|hardness|${i}|0123abcd`, { ts: TS + i, s: 1 }]));
  state.titles = Object.fromEntries(SUBJECTS.map((s) => [s, { rank: 4, ts: TS }]));
  state.speakMedals = Object.fromEntries(['basics', 'structure', 'conversation', 'pressure'].map((g) => [g, { tier: MEDAL_TIERS[2], ts: TS }]));
  state.kenMedal = { ts: TS };
  state.quests = { day: day(400), items: times(3, () => ({ id: 'beatYesterday', done: true })) };
  state.weekly = { week: '2026-W52', focus: { kind: 'filler', value: 'zeg maar' } };
  state.programme = { start: day(0), baseline: { promptId: 'opinion:1000', drill: 'prep', metrics: round(0).metrics }, final: { metrics: round(0).metrics } };

  // Every lesson of every module done, its questions in the course review queue in both languages.
  state.courseReviews = {};
  for (const subject of SUBJECTS) {
    const mods = MODULES.filter((m) => m.subject === subject);
    const lessons = {};
    const plans = [];
    for (const m of mods) {
      for (const id of m.lessons) {
        const n = (m.questions || {})[id] || 6;
        const parts = (m.parts || {})[id] || [];
        lessons[id] = {
          read: TS, passed: TS, perfect: TS, opened: TS, sayIt: TS, situation: { pts: 10, ts: TS }, pushback: { ts: TS },
          parts: Object.fromEntries(parts.map((p) => [p, { ts: TS, ok: true }])),
          again: { q: times(n, (i) => `${id}#r${i}`), got: times(n, (i) => `${id}#r${i}`), lost: [] },
        };
        for (const l of LANGS) for (let i = 0; i < n; i += 1) state.courseReviews[`${l}|${id}#r${i}`] = { box: 6, due: day(i), lesson: id, subject, lastSure: true };
        plans.push({ id: `${id}:${TS}`, lessonId: id, text: words(160), day: day(0), due: day(7), asked: 2, outcome: { used: 'partly', note: words(160), ts: TS } });
      }
    }
    state.courses[subject] = {
      lessons,
      // 50 is the cap a merge keeps (PLANS_CAP, src/core/joins.js).
      plans: plans.slice(0, 50),
      sessions: times(mods.length ? 200 : 0, (i) => ({ day: day(i), kind: 'lesson', lessonId: mods[i % mods.length].lessons[0], correct: 6, total: 6, ts: TS + i })),
      prepped: times(50, (i) => `e${TS + i}`),
      medals: Object.fromEntries(mods.map((m) => [m.id, { tier: 'gold', ts: TS }])),
      checks: Object.fromEntries(mods.map((m) => [m.id, { last: day(400), best: 10, total: 10, perfect: TS }])),
      tests: Object.fromEntries(mods.flatMap((m) => [1, 2, 3, 4].map((level) => [`${m.id}:l${level}`, {
        best: 100, last: 100, attempts: 20, lastDay: day(400),
        byTopic: Object.fromEntries((m.topics || []).map((t) => [t.id, { correct: 5, total: 5 }])),
        items: times(20, (i) => `${m.lessons[i % m.lessons.length]}#b${i}`),
      }]))),
      seenIntros: mods.map((m) => m.id),
      seenLevels: mods.flatMap((m) => (m.topics || []).flatMap((t) => [1, 2, 3, 4].map((level) => `${t.id}:${level}`))),
    };
  }
  return state;
}

test('a device with every list at its cap syncs well under the limit', () => {
  const row = syncable(fullState());
  const bytes = Buffer.byteLength(JSON.stringify(row), 'utf8');
  assert.ok(bytes < 4194304, `${bytes} bytes, half the limit is 4194304`); // half the limit
});
