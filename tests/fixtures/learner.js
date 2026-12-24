// A learner who practises for weeks, played with the app's own rules (round.js, course.js and the rest), so the states
// are the ones a phone really holds. `at` are moments; the day follows from the time zone the process is in.
import { defaultState } from '../../src/core/storage.js';
import { applyRound } from '../../src/core/round.js';
import { analyze } from '../../src/core/metrics.js';
import { dayKey, reconcileStreak } from '../../src/core/progress.js';
import { makePrompt, seededRng } from '../../src/core/lesson.js';
import { applyLesson, applyPart, applyDue, applySituation, applyTopUp, markOpened, markSayIt, markIntroSeen, markLevelSeen, commitPlanDraft } from '../../src/core/course.js';
import { applyTest } from '../../src/core/practicetest.js';
import { applyCheck, undoCheck } from '../../src/core/levelcheck.js';
import { saveRun } from '../../src/core/caseplay.js';
import { CASES } from '../../src/content/cases/index.js';
import { setSpoken } from '../../src/core/spoken.js';
import { unclearKey, markUnclear } from '../../src/core/unclear.js';
import { addTake } from '../../src/core/voicelog.js';
import { chooseFocus } from '../../src/core/weekly.js';
import { startProgramme } from '../../src/core/programme.js';
import { addEvent, reflect } from '../../src/core/realweek.js';
import { askFriend, addFriendRating } from '../../src/core/friend.js';
import { setGoal } from '../../src/core/xp.js';
import { unlockBadge, markFilmSeen } from '../../src/core/badges.js';
import { MODULES, isComing, isRetiring, topicsOf, partsOf, placeOf } from '../../src/content/courses/index.js';
import nl from '../../src/content/prompts.nl.js';

const DRILLS = ['minute', 'explain', 'prep', 'bridge', 'smalltalk', 'story', 'pause', 'debate', 'frame', 'followUp'];
const usable = MODULES.filter((m) => !isComing(m) && !isRetiring(m) && topicsOf(m) && m.lessons.length > 3);
const WORDS = 'ik denk dat we eh eerst de lijn moeten bekijken en dan pas de cijfers van vorige week bespreken met het team';

export function learner({ seed = 1, from = null } = {}) {
  const rng = seededRng(seed);
  let s = from || { ...defaultState(), onboarded: true };
  let n = 0;
  const pick = (list) => list[Math.floor(rng() * list.length)];
  const answers = (id, k = 3) => Object.fromEntries(Array.from({ length: k }, (_, i) => [`${id}#r${i}`, rng() > 0.25]));
  const mod = (subject) => pick(usable.filter((m) => !subject || m.subject === subject));
  const does = {
    round(today, now) {
      const prompt = makePrompt(pick(DRILLS), nl, rng, s.seen);
      const transcript = rng() > 0.1 ? WORDS : `${WORDS} ${WORDS}`;
      s = applyRound(s, { prompt, transcript, metrics: analyze(transcript, 40, 'nl'), durationS: 40.4, targetS: 60, lang: 'nl', mode: rng() > 0.5 ? 'speak' : 'type', rating: 1 + Math.floor(rng() * 5), coach: rng() > 0.7 ? { overall: 4, improvement: 'Rustiger' } : null, prepS: 0, modifier: null }, today, now).state;
    },
    lesson(today, now) {
      const m = mod(); const lessonId = pick(m.lessons); const ids = partsOf(m, lessonId);
      s = markOpened(s, m.subject, lessonId, now);
      if (!ids) { s = applyLesson(s, { subject: m.subject, lessonId, firstTry: answers(lessonId), lang: 'nl' }, today, now).state; return; }
      const upTo = rng() > 0.4 ? ids.length : 1 + Math.floor(rng() * (ids.length - 1));
      ids.slice(0, upTo).forEach((partId, i) => {
        const firstTry = answers(lessonId, 2);
        s = applyPart(s, { subject: m.subject, lessonId, partId, partIds: ids, firstTry, lang: 'nl', cards: Object.entries(firstTry).map(([id, ok]) => ({ id, xp: ok ? 2 : 0 })) }, today, now + i).state;
      });
      const again = s.courses[m.subject].lessons[lessonId].again;
      if (again) s = applyTopUp(s, { subject: m.subject, lessonId, qid: again.q[0], ok: rng() > 0.5 }, today, now).state;
    },
    due(today, now) {
      const m = mod(); const id = pick(m.lessons);
      s = applyDue(s, { subject: m.subject, results: answers(id), lang: 'nl', maintenance: rng() > 0.7, prep: rng() > 0.7 ? `e${n}` : null }, today, now).state;
    },
    situation(today, now) { const m = mod(); s = applySituation(s, { subject: m.subject, lessonId: pick(m.lessons), pts: 2 }, today, now).state; },
    known(today, now) {
      const m = mod(); const level = pick([1, 2]);
      const questions = m.lessons.filter((id) => (placeOf(id) || {}).level === level).slice(0, 4).flatMap((id) => [0, 1].map((i) => ({ id: `${id}#r${i}`, lessonId: id, topic: placeOf(id).topicId })));
      const done = applyCheck(s, { subject: m.subject, meta: m, level, questions, results: Object.fromEntries(questions.map((q, i) => [q.id, i > 0 || rng() > 0.3])), lang: 'nl' }, today, now);
      if (done) s = rng() > 0.7 ? undoCheck(done.state, m, level, now + 5) : done.state;
    },
    test(today, now) {
      const m = mod(); const topic = topicsOf(m)[0];
      const questions = topic.levels.flatMap((id, i) => [1, 2].map((k) => ({ id: `${id}#b${k}`, topic: topic.id, level: i + 1 })));
      s = applyTest(s, { subject: m.subject, testId: `${m.id}/L1`, questions, results: Object.fromEntries(questions.map((q) => [q.id, rng() > 0.2])), lang: 'nl' }, today, now).state;
    },
    hardCase(today, now) {
      const c = pick(CASES); const plays = Math.floor(rng() * 3);
      const run = (k) => ({ s: 7, v: 1, n: k, p: 'a.b' });
      if (plays) s = { ...s, courses: { ...s.courses, [c.subject]: { ...s.courses[c.subject], cases: { ...(s.courses[c.subject].cases || {}), [c.id]: { plays, first: 60, firstDay: today, done: run(plays) } }, sessions: [{ day: today, kind: 'case', caseId: c.id, ts: now }, ...s.courses[c.subject].sessions].slice(0, 200) } } };
      s = saveRun(s, c, run(plays + 1));
    },
    voice(today, now) {
      const m = mod('speak');
      s = addTake(s, { ts: now, lessonId: m.lessons[0], partId: 'say', kind: 'free', lang: 'nl', stats: { seconds: 20.5, voiced: 15, pauses: 3, pitchHz: null }, ...(rng() > 0.8 ? { baseline: true } : {}) });
      s = setSpoken(s, m.id, 1 + Math.floor(rng() * 5), now);
    },
    small(today, now) {
      const m = mod(); const id = pick(m.lessons);
      s = markSayIt(markIntroSeen(s, m.id), m.subject, id, now);
      s = markLevelSeen(s, m.subject, `${m.id}/${topicsOf(m)[0].id}`, 2);
      s = markUnclear(s, unclearKey('nl', id, 'one', 0, `text ${n}`), rng() > 0.5, now);
      s = markFilmSeen(s, `film-${Math.floor(rng() * 30)}`);
      if (rng() > 0.6) s = commitPlanDraft({ ...s, ui: { ...s.ui, planDraft: { subject: m.subject, lessonId: id, text: 'Morgen bij de overdracht' } } }, today, `p${now.toString(36)}`);
      if (rng() > 0.6) s = { ...s, events: reflect(addEvent(s.events, { type: 'client', date: today, text: `Gesprek ${n}`, topics: [m.id] }, `e${now}`), rng() > 0.5 ? `e${now}` : 'none', { rating: 4, next: 'Eerder stoppen', skills: ['pause'] }) };
      if (rng() > 0.7) { const nonce = `ab${String(seed * 1000 + n).padStart(6, '0').slice(-6)}`; s = askFriend(s, { id: 'm1', drill: 'minute' }, nonce, now); s = addFriendRating(s, { nonce, clear: 4, structured: 3, confident: 5, line: 'Mooi rustig' }, now + 1000); }
      if (rng() > 0.8) s = setGoal(s, pick([20, 30, 50]), now);
      if (rng() > 0.9) s = unlockBadge(s, 'curious', now);
      if (rng() > 0.8) s = { ...s, courses: { ...s.courses, [m.subject]: { ...s.courses[m.subject], dueSkip: today } } };
    },
  };
  return {
    get state() { return s; },
    set state(v) { s = v; },
    // One thing done at a moment, after what the app does on opening.
    do(what, now) {
      n += 1;
      const today = dayKey(new Date(now));
      s = reconcileStreak(s, today).state;
      s = chooseFocus(s, new Date(now), pick([...DRILLS.slice(0, 4), null]));
      if (!s.programme) s = startProgramme(s, today, nl, 'nl', rng);
      does[what](today, now);
      return s;
    },
    // Every lesson of the shortest module, all right: a medal that does not hang on chance or on how much content there is.
    finishModule(start) {
      const m = usable.reduce((a, b) => (b.lessons.length < a.lessons.length ? b : a));
      const today = dayKey(new Date(start));
      m.lessons.forEach((lessonId, k) => {
        const ids = partsOf(m, lessonId);
        const right = Object.fromEntries([0, 1].map((i) => [`${lessonId}#r${i}`, true]));
        const at = start + k * 60000;
        if (!ids) s = applyLesson(s, { subject: m.subject, lessonId, firstTry: right, lang: 'nl' }, today, at).state;
        else ids.forEach((partId, i) => { s = applyPart(s, { subject: m.subject, lessonId, partId, partIds: ids, firstTry: right, lang: 'nl', cards: Object.keys(right).map((id) => ({ id, xp: 2 })) }, today, at + i).state; });
      });
      return s;
    },
    // A day of practice: a few things, from `start` on, some minutes apart.
    day(start, k = 3) {
      for (let i = 0; i < k; i += 1) this.do(i === 0 ? pick(['round', 'lesson', 'due']) : pick(Object.keys(does)), start + i * 7 * 60000);
      return s;
    },
  };
}
