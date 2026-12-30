// v16 flair: medals per module, titles per subject, the daily goal and the
// one big moment of a done screen. Pure. Earned by real learning only;
// nothing earned is ever taken away, and nothing here gates content.
// Spec: docs/superpowers/specs/2026-11-11-v16-flair-design.md.
import { MODULES, ALL_SUBJECTS, TITLE_IN_COURSE, lessonTotal, unfinished, isRetiring, isComing } from '../content/courses/index.js';
import { masteryOf } from './mastery.js';
import { DRILL_GROUPS } from './layout.js';
import { finalTestId, GOLD_PCT } from './testrules.js';
import { settleParts } from './micro.js';
import { kenMedalEarned } from './lookback.js';
import { newBadges, hasKenMedal } from './badges.js';
import { spokenRating, SPOKEN_GOLD } from './spoken.js';
import { isDone, byCheck } from './known.js';

export { hasKenMedal };

export { creditXp, XP_DAYS_KEEP, GOALS, DEFAULT_GOAL, goalOf, goalProgress, goalJustReached, setGoal, isPerfect } from './xp.js';

// ---- Medals ----
// Merijn's answers (Q8): silver at a perfect quiz on 75% of the levels.
export const SILVER_SHARE = 0.75;
export const TIERS = ['bronze', 'silver', 'gold'];
const rankOf = (tier) => TIERS.indexOf(tier) + 1; // 0 for none

const courseOf = (state, subject) => ((state && state.courses) || {})[subject] || {};

// The tier the rules give a course module now, or null. Bronze: every level
// finished, by doing it or by the level check. Silver: bronze and a perfect quiz (his own, in the lesson) on ceil(75%) of the levels. Gold:
// silver and the final test (the Expert level test) at 90 percent or more (v18),
// or a perfect module check (one done earlier still counts: nobody loses a medal). A Speaking module with a set
// piece (meta.spokenCheck) also needs a recording of it that he rates 4 or higher, except with that old perfect check:
// nothing makes one any more, so it keeps the gold it gave. A stored gold is never taken away.
export function goldSteps(state, meta) {
  const c = courseOf(state, meta.subject);
  const check = (c.checks || {})[meta.id];
  const old = !!(check && check.perfect);
  const final = (c.tests || {})[finalTestId(meta.id)];
  return {
    test: !(old || (final && final.best >= GOLD_PCT)),
    spoken: !!meta.spokenCheck && !old && spokenRating(state, meta.id) < SPOKEN_GOLD,
  };
}

export function medalFor(state, meta) {
  if (isRetiring(meta)) return null;
  const c = courseOf(state, meta.subject);
  const lessons = c.lessons || {};
  if (!meta.lessons.length || unfinished(meta) || !meta.lessons.every((id) => isDone(lessons[id]))) return null;
  const perfect = meta.lessons.filter((id) => lessons[id].perfect).length;
  if (perfect < Math.ceil(meta.lessons.length * SILVER_SHARE)) return 'bronze';
  const open = goldSteps(state, meta);
  return open.test || open.spoken ? 'silver' : 'gold';
}

// The stored medal of a module (what the screens show), or null.
export const storedMedal = (state, subject, moduleId) => {
  const m = (courseOf(state, subject).medals || {})[moduleId];
  return m && TIERS.includes(m.tier) ? m.tier : null;
};

// Modules whose rules now give a higher tier than the stored one.
export function newMedals(state, subject, modules = MODULES) {
  return modules.filter((m) => m.subject === subject).flatMap((m) => {
    const tier = medalFor(state, m);
    return rankOf(tier) > rankOf(storedMedal(state, subject, m.id)) ? [{ moduleId: m.id, tier }] : [];
  });
}

// Speaking medals per drill group (Q4), in the same ladder. Bronze: every
// drill of the group practised (3 rounds or more). Silver: bronze and
// ceil(75%) of its drills owned. Gold: silver and a boss round (the
// speaking check) scored 4 or higher; one done earlier counts.
const score = (e) => e.rating ?? (e.coach && e.coach.overall) ?? 0;
export const BOSS_GOLD_SCORE = 4;

export function speakMedalFor(state, group, now) {
  const history = (state && state.history) || [];
  const m = group.drills.map((d) => masteryOf(history, d, now));
  if (!m.every((x) => x !== 'learn')) return null;
  if (m.filter((x) => x === 'own').length < Math.ceil(group.drills.length * SILVER_SHARE)) return 'bronze';
  return history.some((e) => e && e.drill === 'boss' && e.metrics && score(e) >= BOSS_GOLD_SCORE) ? 'gold' : 'silver';
}

export const storedSpeakMedal = (state, groupId) => {
  const m = ((state && state.speakMedals) || {})[groupId];
  return m && TIERS.includes(m.tier) ? m.tier : null;
};

export function newSpeakMedals(state, now, groups = DRILL_GROUPS) {
  return groups.flatMap((g) => {
    const tier = speakMedalFor(state, g, now);
    return rankOf(tier) > rankOf(storedSpeakMedal(state, g.id)) ? [{ groupId: g.id, tier }] : [];
  });
}

// ---- Ken's name medal ----
// Not a tier of the lesson medals: one seal with his name, stored as state.kenMedal = { ts }.

// ---- Titles ----
// Merijn's answers (Q2): Leerling, Gezel, Vakman, Meester (i18n title_1..4).
// Course subjects: a share of the subject's levels (so new content needs no
// new numbers) and medals. Speaking: drill mastery and boss rounds.
export const TITLE_RULES = {
  course: [
    { rank: 1, share: 0, medals: 0, tier: null },
    { rank: 2, share: 0.10, medals: 1, tier: 'bronze' },
    { rank: 3, share: 0.35, medals: 2, tier: 'silver' },
    { rank: 4, share: 0.70, medals: 3, tier: 'gold' },
  ],
  speak: [
    { rank: 1, rounds: 1 },
    { rank: 2, practised: 4, days: 7 },
    { rank: 3, owned: 4, bosses: 1 },
    { rank: 4, owned: 10, bosses: 3 },
  ],
};
export const SUBJECTS_TITLED = ALL_SUBJECTS;

// Levels finished and medals (stored or by the rules, whichever is higher).
function courseStanding(state, subject, modules) {
  const mods = modules.filter((m) => m.subject === subject && !isRetiring(m));
  const lessons = courseOf(state, subject).lessons || {};
  const total = mods.reduce((a, m) => a + lessonTotal(m), 0); // lessons still to come count: a half-written module earns no rank early
  const passed = mods.reduce((a, m) => a + m.lessons.filter((id) => isDone(lessons[id])).length, 0);
  const tiers = mods.map((m) => Math.max(rankOf(storedMedal(state, subject, m.id)), rankOf(medalFor(state, m))));
  const atLeast = (tier) => tiers.filter((r) => r >= rankOf(tier)).length;
  // What the open modules can still give: lessons to pass, and modules whose medal can reach a tier.
  const open = mods.reduce((a, m) => a + (isComing(m) ? 0 : m.lessons.length), 0) - passed;
  const canReach = (tier) => mods.filter((m, i) => tiers[i] < rankOf(tier) && m.lessons.length && !unfinished(m)).length;
  return { total, passed, atLeast, open, canReach };
}

const needLevels = (rule, total) => Math.max(1, Math.ceil(total * rule.share));

function speakStanding(state, now) {
  const history = ((state && state.history) || []).filter((e) => e && e.metrics);
  const drills = DRILL_GROUPS.flatMap((g) => g.drills);
  const m = drills.map((d) => masteryOf(history, d, now));
  const day = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; };
  return {
    rounds: history.length,
    practised: m.filter((x) => x !== 'learn').length,
    owned: m.filter((x) => x === 'own').length,
    days: new Set(history.map((e) => day(e.ts))).size,
    bosses: history.filter((e) => e.drill === 'boss').length,
  };
}

const speakMeets = (r, s) => s.rounds >= (r.rounds || 0) && s.practised >= (r.practised || 0) && s.days >= (r.days || 0) && s.owned >= (r.owned || 0) && s.bosses >= (r.bosses || 0);

// The rank the rules give now (0 before the first lesson or round): the
// highest rank whose rule holds.
const courseRank = (state, subject, modules) => {
  const s = courseStanding(state, subject, modules);
  if (!s.total) return 0;
  return TITLE_RULES.course.reduce((best, r) => (s.passed >= needLevels(r, s.total) && (!r.tier || s.atLeast(r.tier) >= r.medals) ? r.rank : best), 0);
};

export function titleFor(state, subject, now, modules = MODULES) {
  if (subject === 'speak') {
    // The higher of the drill formula and the course formula (design 1.4); stored ranks never drop anyway.
    const s = speakStanding(state, now);
    const drills = TITLE_RULES.speak.reduce((best, r) => (speakMeets(r, s) ? r.rank : best), 0);
    return Math.max(drills, courseRank(state, subject, modules));
  }
  return courseRank(state, subject, modules);
}

export const storedTitle = (state, subject) => {
  const t = ((state && state.titles) || {})[subject];
  return t && Number.isInteger(t.rank) && t.rank >= 1 && t.rank <= 4 ? t.rank : 0;
};

// A perf or world title is also kept inside courses.<subject> (same { rank, ts }), so it travels with that record.
function withCourseTitles(state, titles, now) {
  return titles.filter((t) => TITLE_IN_COURSE.includes(t.subject)).reduce(
    (courses, t) => ({ ...courses, [t.subject]: { ...(courses[t.subject] || {}), title: { rank: t.rank, ts: now } } }),
    state.courses || {});
}

// Subjects whose rules now give a higher rank than the stored one.
export function newTitles(state, now, modules = MODULES) {
  return SUBJECTS_TITLED.flatMap((subject) => {
    const rank = titleFor(state, subject, now, modules);
    return rank > storedTitle(state, subject) ? [{ subject, rank }] : [];
  });
}

// Stores what the rules newly give (medals first: titles count them) with
// the moment it was earned. Nothing new: the same state object back.
export function awardFlair(state, now, modules = MODULES, { finished = false } = {}) {
  let next = state;
  const medals = [];
  for (const subject of ALL_SUBJECTS) {
    const found = newMedals(next, subject, modules);
    if (!found.length) continue;
    const c = courseOf(next, subject);
    const add = Object.fromEntries(found.map((m) => [m.moduleId, { tier: m.tier, ts: now }]));
    next = { ...next, courses: { ...(next.courses || {}), [subject]: { ...c, lessons: c.lessons || {}, sessions: c.sessions || [], medals: { ...(c.medals || {}), ...add } } } };
    medals.push(...found.map((m) => ({ subject, ...m })));
  }
  const speakMedals = newSpeakMedals(next, now);
  if (speakMedals.length) {
    next = { ...next, speakMedals: { ...(next.speakMedals || {}), ...Object.fromEntries(speakMedals.map((m) => [m.groupId, { tier: m.tier, ts: now }])) } };
  }
  const titles = newTitles(next, now, modules);
  if (titles.length) {
    next = { ...next, titles: { ...(next.titles || {}), ...Object.fromEntries(titles.map((t) => [t.subject, { rank: t.rank, ts: now }])) }, courses: withCourseTitles(next, titles, now) };
  }
  // Ken's name medal: a one-off, earned with the first passed level test, told once.
  const ken = !hasKenMedal(next) && kenMedalEarned(next, modules);
  if (ken) next = { ...next, kenMedal: { ts: now }, ui: { ...(next.ui || {}), kenPending: true } };
  // Badges by rule: the time badges only when a lesson or round just finished (never after a sync).
  const badges = newBadges(next, now, { finished, modules });
  if (badges.length) next = { ...next, badges: { ...(next.badges && typeof next.badges === 'object' ? next.badges : {}), ...Object.fromEntries(badges.map((id) => [id, now])) } };
  return { state: next, medals, speakMedals, titles, ken, badges };
}

// After a sync merge: what another device earned is stored here too, quietly
// (no celebration for things earned elsewhere).
// What another device earned: a micro lesson whose parts came together from two devices is passed
// first (no XP), then the medals and titles that follow from it.
export const afterSync = (state, now, modules = MODULES) => awardFlair(settleParts(state, modules), now, modules).state;

// First v16 start (Q7): existing progress earns its bronze medals and its
// titles quietly, never silver or gold (old sessions did not log hints).
// Once per device (ui.flairBackfilled); a summary for one quiet line.
export function backfillFlair(state, now, modules = MODULES) {
  // Ken's medal for a learner who already passed a level test comes whatever the device's
  // flair backfill says (it ran long ago): stored here, shown once as a celebration on the next open.
  if (!hasKenMedal(state) && kenMedalEarned(state, modules)) {
    state = { ...state, kenMedal: { ts: now }, ui: { ...(state.ui || {}), kenPending: true } };
  }
  // Rule badges for what was already earned: every start, quietly, never the time badges.
  const owed = newBadges(state, now, { modules });
  if (owed.length) state = { ...state, badges: { ...(state.badges && typeof state.badges === 'object' ? state.badges : {}), ...Object.fromEntries(owed.map((id) => [id, now])) } };
  const ui = state.ui || {};
  if (ui.flairBackfilled) return backfillKnown(state, now, modules);
  let next = state;
  let count = 0;
  for (const subject of ALL_SUBJECTS) {
    const add = Object.fromEntries(modules.filter((m) => m.subject === subject && medalFor(next, m) && !storedMedal(next, subject, m.id))
      .map((m) => [m.id, { tier: 'bronze', ts: now }]));
    const n = Object.keys(add).length;
    if (!n) continue;
    count += n;
    const c = courseOf(next, subject);
    next = { ...next, courses: { ...(next.courses || {}), [subject]: { ...c, lessons: c.lessons || {}, sessions: c.sessions || [], medals: { ...(c.medals || {}), ...add } } } };
  }
  const speak = Object.fromEntries(DRILL_GROUPS.filter((g) => speakMedalFor(next, g, now) && !storedSpeakMedal(next, g.id)).map((g) => [g.id, { tier: 'bronze', ts: now }]));
  if (Object.keys(speak).length) {
    count += Object.keys(speak).length;
    next = { ...next, speakMedals: { ...(next.speakMedals || {}), ...speak } };
  }
  const titles = newTitles(next, now, modules);
  if (titles.length) next = { ...next, titles: { ...(next.titles || {}), ...Object.fromEntries(titles.map((t) => [t.subject, { rank: t.rank, ts: now }])) }, courses: withCourseTitles(next, titles, now) };
  const top = titles.reduce((best, t) => (!best || t.rank > best.rank ? t : best), null);
  const summary = count || top ? { medals: count, subject: top ? top.subject : null, rank: top ? top.rank : 0 } : null;
  return { state: { ...next, ui: { ...(next.ui || {}), flairBackfilled: true, ...(summary ? { flairNote: summary } : {}) } }, summary };
}

// Lessons finished by the level check count as finished since 24 Dec: what earlier marks now give is stored at the
// first start after that and told in the same one quiet line. Once per device (ui.knownBackfilled); from then on
// the check itself gives it.
function backfillKnown(state, now, modules) {
  const marked = Object.values(state.courses || {}).some((c) => Object.values((c && c.lessons) || {}).some(byCheck));
  if (!marked || state.ui.knownBackfilled === true) return { state, summary: null };
  const won = awardFlair(state, now, modules);
  const top = won.titles.reduce((best, x) => (!best || x.rank > best.rank ? x : best), null);
  const medals = won.medals.length + won.speakMedals.length;
  const summary = medals || top ? { medals, subject: top ? top.subject : null, rank: top ? top.rank : 0, known: true } : null;
  return { state: { ...won.state, ui: { ...won.state.ui, knownBackfilled: true, ...(summary ? { flairNote: summary } : {}) } }, summary };
}

// One big moment per screen: Ken's name medal, then title, then medal, then the daily goal, then
// the lesson itself (XP earned). The rest become quiet lines.
export function celebrationOf(result) {
  const r = result || {};
  const items = [
    ...(r.ken ? [{ kind: 'ken' }] : []),
    ...(r.titles || []).map((x) => ({ kind: 'title', ...x })),
    ...(r.medals || []).map((x) => ({ kind: 'medal', ...x })),
    ...(r.speakMedals || []).map((x) => ({ kind: 'medal', ...x })),
    ...(r.badges || []).map((id) => ({ kind: 'badge', id })),
    ...(r.goalReached ? [{ kind: 'goal' }] : []),
    ...(r.xp > 0 ? [{ kind: 'lesson', xp: r.xp }] : []),
  ];
  // A badge is never the big moment: it is a quiet line under whatever is.
  const big = items.find((x) => x.kind !== 'badge') || null;
  return { big, quiet: items.filter((x) => x !== big) };
}

// What is still missing for the next rank of a course subject; null at
// Meester. Speaking returns the counts its next rule still needs. `later: true` when the modules that
// are open now cannot give it: the rest is still to come, so a count would ask for something he cannot do.
export function titleNextNeeds(state, subject, now, modules = MODULES) {
  const cur = Math.max(storedTitle(state, subject), titleFor(state, subject, now, modules));
  if (cur >= 4) return null;
  if (subject === 'speak') {
    const r = TITLE_RULES.speak[cur];
    const s = speakStanding(state, now);
    const gap = (k) => Math.max(0, (r[k] || 0) - s[k]);
    return { rank: r.rank, rounds: gap('rounds'), practised: gap('practised'), days: gap('days'), owned: gap('owned'), bosses: gap('bosses') };
  }
  const r = TITLE_RULES.course[cur];
  const s = courseStanding(state, subject, modules);
  const levels = Math.max(0, needLevels(r, s.total) - s.passed);
  const medals = r.tier ? Math.max(0, r.medals - s.atLeast(r.tier)) : 0;
  const later = levels > s.open || (medals > 0 && medals > s.canReach(r.tier));
  return { rank: r.rank, levels, medals, tier: r.tier, ...(later ? { later } : {}) };
}
