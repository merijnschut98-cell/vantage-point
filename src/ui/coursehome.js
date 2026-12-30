// What the course screens share: the reason line of a pick and what it opens, the plan row, the parts of the module
// page that live below its chapters, and the zones of a subject map. The subject page itself is ui/subjectpage.js.
import { h, rowCard } from './dom.js';
import { ico } from './icons.js';
import { MODULES, FIELDS, placeOf, partsOf, isRetiring } from '../content/courses/index.js';
import { partsDone, newQuestions, openPlans } from '../core/course.js';
import { isDone } from '../core/known.js';
import { medalSeal, moduleEndModel, goldNote } from './flairui.js';
import { testRows, testLabel } from './practicetest.js';
import { specOf } from '../core/practicetest.js';
import { FROM_MODULE } from '../core/moduleexit.js';

// The reason line for a course pick: a lesson for an event says so; prep names the event.
export const courseWhy = (t, pick) => t(`courseWhy_${pick.why || pick.reason}`, pick.eventText || '');

// "Draaien · Gevorderd" for a lesson in a topic module; '' otherwise.
export function placeLabel(t, lang, lessonId, modules = MODULES) {
  const p = placeOf(lessonId, modules);
  return p ? t('topicLevel', p.topic.title[lang] || p.topic.title.en, t(`level_${p.level}`)) : '';
}

// The why line of a course pick: a topic lesson names its topic and level, a
// lesson elsewhere its module.
// A split lesson says which micro lesson comes next (resume), or how many it has (fresh).
const partWhy = (t, pick) => (pick.part && pick.lessonId ? ` · ${pick.part.resume ? t('partOf', pick.part.index + 1, pick.part.total) : t('partsCount', pick.part.total)}` : '');

export function pickWhy(t, lang, pick, meta, modules = MODULES) {
  if (pick.part && pick.reason === 'lesson') return pickWhyBase(t, lang, { ...pick, part: undefined }, meta, modules) + partWhy(t, pick);
  return pickWhyBase(t, lang, pick, meta, modules);
}

function pickWhyBase(t, lang, pick, meta, modules = MODULES) {
  if (pick.reason === 'test' && meta) {
    const spec = specOf(meta, pick.testId);
    return spec ? `${courseWhy(t, pick)} · ${testLabel(t, meta, spec, lang)}` : courseWhy(t, pick);
  }
  const place = pick.topicId && pick.lessonId ? placeLabel(t, lang, pick.lessonId, modules) : '';
  if (place) return `${courseWhy(t, pick)} · ${place}`;
  return meta && pick.lessonId ? `${courseWhy(t, pick)} · ${meta.title[lang] || meta.title.en}` : courseWhy(t, pick);
}

// A plan follow-up that is due, as its own quiet row, when the today card asks something else: a lesson left
// halfway comes first there, and the start screen does not show plans at all (design B).
export function planRow(app, subject, pickReason = null) {
  if (pickReason === 'apply') return null;
  const plan = openPlans(app.state, subject, app.today())[0];
  return plan ? rowCard({ cls: 'plan-row', icon: 'pen-line', label: app.t('applyTitle'), meta: plan.text, onclick: () => app.go('apply', { subject, planId: plan.id }) }) : null;
}

// Opens what the Today card or a lesson row points at.
export function openPick(app, subject, pick) {
  if (pick.reason === 'apply') return app.go('apply', { subject, planId: pick.planId });
  if (pick.reason === 'prep') return app.go('due', { subject, questionIds: pick.questionIds, prep: pick.eventId });
  if (pick.reason === 'due') return app.go('due', { subject });
  if (pick.reason === 'maintain') return app.go('due', { subject, questionIds: [pick.questionId], maintenance: true });
  if (pick.reason === 'lesson') return app.go('lesson', { subject, moduleId: pick.moduleId, lessonId: pick.lessonId });
  if (pick.reason === 'situation') return app.go('situation', { subject, moduleId: pick.moduleId, lessonId: pick.lessonId });
  if (pick.reason === 'sayIt') return app.startSayIt(subject, pick.moduleId, pick.lessonId);
  if (pick.reason === 'test') return app.go('test', { subject, moduleId: pick.moduleId, testId: pick.testId });
  return null;
}

// Under the last topic: the module's medal (an empty ring before bronze).
// The level tests join it (v18 T2): the Expert test is the module's final test and
// replaces the module check (old links go to the module screen, old records still count).
export function moduleEnd(app, meta) {
  if (isRetiring(meta)) return null;
  const end = moduleEndModel(app.state, meta);
  const note = goldNote(app.t, meta, end.tier);
  return h('div', { class: 'path-end' }, medalSeal(app.t, end.tier, 24), note ? h('p', { class: 'muted small gold-note' }, note) : null);
}

// The row of level tests under the topics of the module screen.
export function levelTestRows(app, meta) {
  return testRows(app.t, app.state, meta, (testId) => app.go('test', { subject: meta.subject, moduleId: meta.id, testId, from: FROM_MODULE }), app.lang);
}

// The lesson rows of a flat module (no topics): one button per lesson, passed ones ticked. It starts loading
// when it is called; titles come from the content file, never from state.
export function lessonList(app, meta) {
  const t = app.t;
  const lessons = ((app.state.courses || {})[meta.subject] || { lessons: {} }).lessons;
  const list = h('div', { class: 'lesson-list' });
  app.openModule(meta.subject, meta.id).then((mod) => {
    list.replaceChildren(...mod.lessons.map((l) => {
      const p = lessons[l.id] || {};
      const ids = partsOf(meta, l.id);
      const some = ids && !isDone(p) ? partsDone(lessons, l.id, ids) : 0;
      const grown = newQuestions(app.state, meta.subject, l);
      return h('button', {
        class: `lesson-row${isDone(p) ? ' passed' : ''}`,
        onclick: () => app.go('lesson', { subject: meta.subject, moduleId: meta.id, lessonId: l.id }),
      }, ico(isDone(p) ? 'circle-check' : 'circle'), h('span', { class: 'lesson-text' }, l.title, grown ? h('span', { class: 'lesson-grown muted small' }, t('lessonGrown', grown)) : null), some ? h('span', { class: 'lesson-parts mono small muted', 'aria-label': t('partsDone', some, ids.length) }, `${some}/${ids.length}`) : null);
    }));
  }).catch(() => list.replaceChildren(h('p', { class: 'note' }, t('loadError'))));
  return list;
}

// 15 Nov (Merijn): under a map the list groups the modules by the map's zones (the fields), in the map's order and
// with its names, not by the old tracks. null without a map: the tracks stay.
export function zoneGroups(subject, map, fields = FIELDS, modules = MODULES) {
  if (!map) return null;
  return map.zones.map((z) => {
    const field = fields.find((f) => f.id === z.field);
    return { field, label: z.label, modules: field.modules.map((id) => modules.find((m) => m.id === id)) };
  });
}
