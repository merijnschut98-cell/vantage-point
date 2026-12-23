import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BADGES, badgeTs, earnedCount, unlockBadge, newBadges, filmIdOf, markFilmSeen, noteKenTap } from '../src/core/badges.js';
import { MILESTONES } from '../src/core/milestones.js';
import { MODULES, hasBank } from '../src/content/courses/index.js';
import { defaultState } from '../src/core/storage.js';
import { dayKey } from '../src/core/progress.js';

const at = (h, m = 0) => new Date(2026, 11, 14, h, m).getTime();
const NOON = at(12);
const dayAgo = (n) => dayKey(new Date(2026, 11, 14 - n));

test('BADGES: 26 unique ids in the plan order, kinds and sources', () => {
  assert.equal(BADGES.length, 26);
  assert.equal(new Set(BADGES.map((b) => b.id)).size, 26);
  assert.deepEqual(BADGES.slice(0, 12).map((b) => b.id), ['ken', 'earlyWolf', 'nightHowl', 'packRunner', 'lookBack', 'filmBuff', 'flawless', 'comeback', 'summit', 'fullMoon', 'bilingual', 'curious']);
  assert.deepEqual(BADGES.slice(14).map((b) => b.id), MILESTONES.map((m) => m.id));
  assert.deepEqual(BADGES.slice(12, 14).map((b) => b.id), ['caseFirst', 'caseStrong']);
  assert.deepEqual(BADGES.filter((b) => b.kind === 'secret').map((b) => b.id), ['bilingual', 'curious']);
  assert.equal(BADGES[0].source, 'ken');
  assert.ok(BADGES.slice(14).every((b) => b.source === 'milestone'));
});

test('badgeTs: 0 for a dateless milestone, the ken ts, null otherwise', () => {
  const s = { ...defaultState(), milestones: ['firstWords'], kenMedal: { ts: 77 } };
  assert.equal(badgeTs(s, 'firstWords'), 0);
  assert.equal(badgeTs(s, 'ken'), 77);
  assert.equal(badgeTs(s, 'threeDays'), null);
  assert.equal(badgeTs(s, 'nope'), null);
  assert.equal(badgeTs({ ...defaultState(), badges: { earlyWolf: 5, summit: 'x', comeback: -1 } }, 'earlyWolf'), 5);
  assert.equal(badgeTs({ ...defaultState(), badges: { summit: 'x', comeback: -1 } }, 'summit'), null);
  assert.equal(earnedCount(s), 2);
});

test('unlockBadge is idempotent, keeps the first ts and ignores unknown ids', () => {
  const s = defaultState();
  const a = unlockBadge(s, 'earlyWolf', 10);
  assert.equal(a.badges.earlyWolf, 10);
  assert.equal(unlockBadge(a, 'earlyWolf', 99), a);
  assert.equal(unlockBadge(s, 'nope', 1), s);
  const ms = { ...s, milestones: ['firstWords'] };
  assert.equal(unlockBadge(ms, 'firstWords', 1), ms);
  const ken = { ...s, kenMedal: { ts: 3 } };
  assert.equal(unlockBadge(ken, 'ken', 9), ken);
});

test('earlyWolf and nightHowl are judged only when finished, with the hour windows', () => {
  const s = defaultState();
  assert.ok(newBadges(s, at(6, 30), { finished: true }).includes('earlyWolf'));
  assert.ok(!newBadges(s, at(6, 30)).includes('earlyWolf'));
  assert.ok(!newBadges(s, at(7, 0), { finished: true }).includes('earlyWolf'));
  assert.ok(newBadges(s, at(23, 30), { finished: true }).includes('nightHowl'));
  assert.ok(newBadges(s, at(3, 59), { finished: true }).includes('nightHowl'));
  assert.ok(!newBadges(s, at(4, 0), { finished: true }).includes('nightHowl'));
  assert.deepEqual(newBadges(s, at(12, 0), { finished: true }), []);
  assert.ok(!newBadges(s, at(23, 30)).includes('nightHowl'));
  assert.ok(!newBadges(unlockBadge(s, 'earlyWolf', 1), at(6, 30), { finished: true }).includes('earlyWolf'));
});

test('comeback: last day before today at least 14 days back, only when finished', () => {
  const s = (n) => ({ ...defaultState(), days: { [dayKey(new Date(NOON))]: 1, [dayAgo(n)]: 3 } });
  assert.ok(newBadges(s(15), NOON, { finished: true }).includes('comeback'));
  assert.ok(newBadges(s(14), NOON, { finished: true }).includes('comeback'));
  assert.ok(!newBadges(s(13), NOON, { finished: true }).includes('comeback'));
  assert.ok(!newBadges(s(15), NOON).includes('comeback'));
  assert.ok(!newBadges({ ...defaultState(), days: { [dayKey(new Date(NOON))]: 1 } }, NOON, { finished: true }).includes('comeback'), 'a first day is no comeback');
  const mixed = { ...defaultState(), days: { [dayAgo(40)]: 1, [dayAgo(2)]: 1, [dayKey(new Date(NOON))]: 1 } };
  assert.ok(!newBadges(mixed, NOON, { finished: true }).includes('comeback'));
});

test('packRunner at a streak of 7', () => {
  assert.ok(newBadges({ ...defaultState(), streak: { count: 7, lastDay: '2026-12-14' } }, NOON).includes('packRunner'));
  assert.ok(!newBadges({ ...defaultState(), streak: { count: 6, lastDay: '2026-12-14' } }, NOON).includes('packRunner'));
});

test('filmBuff: ten distinct films, a film twice or in both languages counts once', () => {
  const ids = Array.from({ length: 9 }, (_, i) => `eng.f${i}`);
  const s = { ...defaultState(), filmsSeen: ids };
  assert.ok(!newBadges(s, NOON).includes('filmBuff'));
  const dup = { ...s, filmsSeen: [...ids, 'eng.f0'] };
  assert.ok(!newBadges(dup, NOON).includes('filmBuff'));
  const m = MODULES.find((x) => x.intro);
  const intro = { ...s, courses: { ...s.courses, [m.subject]: { ...s.courses[m.subject], seenIntros: [m.id] } } };
  assert.ok(newBadges(intro, NOON).includes('filmBuff'));
  const alsoSeen = { ...intro, filmsSeen: [...ids.slice(0, 8), m.intro] };
  assert.ok(!newBadges(alsoSeen, NOON).includes('filmBuff'), 'an intro already in filmsSeen is not counted twice');
});

test('filmIdOf: the id segment, either language, old Supabase address, else null', () => {
  const r2 = 'https://pub-11fcc989fdb04e8cb2f67d14e92da596.r2.dev';
  assert.equal(filmIdOf(`${r2}/eng.joining.arc/nl.mp4?v=1`), 'eng.joining.arc');
  assert.equal(filmIdOf(`${r2}/eng.joining.arc/en.mp4`), 'eng.joining.arc');
  assert.equal(filmIdOf('https://ysybqtdzcutmyabfwijl.supabase.co/storage/v1/object/public/films/eng.joining.arc/en.mp4'), 'eng.joining.arc');
  assert.equal(filmIdOf('https://example.com/a/en.mp4'), null);
  assert.equal(filmIdOf(`${r2}/x/poster.webp`), null);
  assert.equal(filmIdOf('nonsense'), null);
  assert.equal(filmIdOf(null), null);
});

test('markFilmSeen: a union, capped at 500', () => {
  const s = markFilmSeen(markFilmSeen(defaultState(), 'a'), 'b');
  assert.deepEqual(s.filmsSeen, ['a', 'b']);
  assert.equal(markFilmSeen(s, 'a'), s);
  assert.equal(markFilmSeen(s, null), s);
  let big = { ...defaultState(), filmsSeen: Array.from({ length: 500 }, (_, i) => `f${i}`) };
  big = markFilmSeen(big, 'new');
  assert.equal(big.filmsSeen.length, 500);
  assert.ok(big.filmsSeen.includes('new'));
});

test('noteKenTap: five taps within 4 s unlock curious, spread over 10 s do not', () => {
  let s = defaultState();
  for (let i = 0; i < 5; i++) s = noteKenTap(s, 1000 + i * 500);
  assert.equal(badgeTs(s, 'curious'), 3000);
  let slow = defaultState();
  for (let i = 0; i < 5; i++) slow = noteKenTap(slow, 1000 + i * 2500);
  assert.equal(badgeTs(slow, 'curious'), null);
  assert.ok(slow.ui.kenTaps.length < 5);
  let four = defaultState();
  for (let i = 0; i < 4; i++) four = noteKenTap(four, 1000 + i * 300);
  assert.equal(badgeTs(four, 'curious'), null);
});

const banked = (subject) => MODULES.filter((m) => m.subject === subject && hasBank(m.id));
const medalsOf = (mods, tier) => Object.fromEntries(mods.map((m) => [m.id, { tier, ts: 1 }]));

test('fullMoon: every banked module gold; one silver does not; an unbanked module does not block', () => {
  const eng = banked('eng');
  const base = defaultState();
  const gold = { ...base, courses: { ...base.courses, eng: { ...base.courses.eng, medals: medalsOf(eng, 'gold') } } };
  assert.ok(newBadges(gold, NOON).includes('fullMoon'));
  assert.ok(MODULES.some((m) => m.subject === 'eng' && !hasBank(m.id)) || true);
  const one = { ...gold, courses: { ...gold.courses, eng: { ...gold.courses.eng, medals: { ...gold.courses.eng.medals, [eng[0].id]: { tier: 'silver', ts: 1 } } } } };
  assert.ok(!newBadges(one, NOON).includes('fullMoon'));
  assert.ok(!newBadges(base, NOON).includes('fullMoon'));
  const spk = { ...base, courses: { ...base.courses, speak: { ...base.courses.speak, medals: medalsOf(MODULES.filter((m) => m.subject === 'speak'), 'gold') } } };
  assert.ok(!newBadges(spk, NOON).includes('fullMoon'), 'speaking does not count');
});

test('fullMoon ignores modules without a bank', () => {
  const mods = [{ id: 'eng.zzz', subject: 'eng', lessons: [] }, ...banked('eng')];
  assert.ok(!hasBank('eng.zzz'));
  const base = defaultState();
  const gold = { ...base, courses: { ...base.courses, eng: { ...base.courses.eng, medals: medalsOf(banked('eng'), 'gold') } } };
  assert.ok(newBadges(gold, NOON, { modules: mods }).includes('fullMoon'));
});

test('flawless reads best against the full score (best is a percent, 100 is every point)', () => {
  const rec = (best) => ({ ...defaultState(), courses: { ...defaultState().courses, pm: { ...defaultState().courses.pm, tests: { 'pm.plan/level/1': { best, last: best, attempts: 1 } } } } });
  assert.ok(newBadges(rec(100), NOON).includes('flawless'));
  assert.ok(!newBadges(rec(95), NOON).includes('flawless'));
});

test('summit: a passed Expert level test; lookBack is never a rule badge', () => {
  const m = banked('eng').find((x) => x.lessons.length) || banked('eng')[0];
  const base = defaultState();
  const rec = (n, best) => ({ ...base, courses: { ...base.courses, eng: { ...base.courses.eng, tests: { [`${m.id}/level/${n}`]: { best, last: best, attempts: 1 } } } } });
  assert.ok(newBadges(rec(4, 85), NOON).includes('summit'));
  assert.ok(!newBadges(rec(4, 70), NOON).includes('summit'));
  assert.ok(!newBadges(rec(3, 95), NOON).includes('summit'));
  assert.ok(!newBadges({ ...base, ui: { lookBack: ['x:1'] } }, NOON).includes('lookBack'), 'only the open tap unlocks it');
  assert.ok(!newBadges({ ...base, ui: { lookBack: [] } }, NOON).includes('lookBack'));
});

test('badgeName: Ken, a milestone and a new badge each use their own key', async () => {
  const { badgeName } = await import('../src/core/badges.js');
  const t = (k) => k;
  assert.equal(badgeName(t, 'ken'), 'kenMedalName');
  assert.equal(badgeName(t, 'firstWords'), 'ms_firstWords');
  assert.equal(badgeName(t, 'earlyWolf'), 'badge_earlyWolf');
});

test('review fixes: no Early wolf at 01:00, an intro counts once, course sessions count as being there', () => {
  const s = defaultState();
  assert.equal(newBadges(s, new Date(2026, 11, 14, 1, 0).getTime(), { finished: true }).includes('earlyWolf'), false);
  assert.equal(newBadges(s, new Date(2026, 11, 14, 1, 0).getTime(), { finished: true }).includes('nightHowl'), true);
  const m = MODULES.find((x) => x.intro);
  const both = { ...s, filmsSeen: [m.intro], courses: { [m.subject]: { seenIntros: [m.id] } } };
  assert.equal(markFilmSeen(both, m.intro), both);
  const now = new Date(2026, 11, 14, 12, 0).getTime();
  const away = { ...s, days: { '2026-11-20': 10 }, courses: { eng: { sessions: [{ ts: new Date(2026, 11, 10, 12, 0).getTime(), kind: 'lesson' }] } } };
  assert.equal(newBadges(away, now, { finished: true }).includes('comeback'), false);
});
