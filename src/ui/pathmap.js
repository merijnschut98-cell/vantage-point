// The module as a book (Merijn, 24 Dec, design D): per topic a numbered chapter with four small bars, one open at a
// time, and in it a row per lesson. What is finished, next, started or still closed comes from the course engine and
// the index; the lesson titles sit in the module's content and are filled in when that has loaded.
import { h } from './dom.js';
import { ico } from './icons.js';
import { levelState, levelVisible, nextLesson, partsDone, newQuestions, openerText } from '../core/course.js';
import { isDone } from '../core/known.js';
import { topicsOf, partsOf, loadOpeners } from '../content/courses/index.js';
import { FROM_MODULE } from '../core/moduleexit.js';

// Micro lessons: a level not passed with some, but not all, of its parts done is partial, { done, total }.
// From the index and the state alone. A passed, untouched or unsplit level has none.
function partial(state, meta, lv) {
  const ids = partsOf(meta, lv.lessonId);
  if (!ids || lv.state !== 'todo') return {};
  const done = partsDone((((state.courses || {})[meta.subject]) || {}).lessons || {}, lv.lessonId, ids);
  return done > 0 && done < ids.length ? { partial: { done, total: ids.length } } : {};
}

// Per topic its four lessons: { lessonId, level, state (todo, passed, owned), next, open, partial }. open: a tap goes to
// the lesson; a level opens once the one before it is finished. One lesson of the module is next.
export function pathModel(state, meta, lang) {
  const lessons = (((state.courses || {})[meta.subject]) || {}).lessons || {};
  const next = nextLesson(state, meta);
  const finished = (id) => isDone(lessons[id]);
  return {
    next,
    topics: (topicsOf(meta) || []).map((topic) => {
      const list = topic.levels.map((lessonId, i) => {
        const lv = { lessonId, level: i + 1, state: levelState(state, meta.subject, lessonId, (meta.questions || {})[lessonId] || 0, lang) };
        return { ...lv, next: lessonId === next, open: lessonId === next || levelVisible(topic.levels, i, finished), ...partial(state, meta, lv) };
      });
      const passed = list.filter((l) => l.state !== 'todo').length;
      return { id: topic.id, title: topic.title, passed, total: list.length, lessons: list, done: passed === list.length };
    }),
  };
}

export const openLesson = (app, meta, lessonId) => app.go('lesson', { subject: meta.subject, moduleId: meta.id, lessonId, from: FROM_MODULE });

// The titles of a module's lessons, or null when its content does not load.
export const lessonsOf = (app, meta) => Promise.resolve().then(() => app.openModule(meta.subject, meta.id)).then((mod) => new Map(mod.lessons.map((l) => [l.id, l]))).catch(() => null);

// A header that folds a panel open and shut; a shut panel is inert. `onToggle(open)` runs after each change.
export function fold({ cls, id, head, body, level = 'h2', open = false, onToggle = null }) {
  const panel = h('div', { class: 'ch-panel', id }, h('div', { class: 'ch-inner' }, body));
  const btn = h('button', { type: 'button', class: 'ch-head', 'aria-controls': id }, head);
  const el = h('section', { class: `chapter ${cls}` }, h(level, { class: 'ch-h' }, btn), panel);
  const set = (on) => {
    el.classList.toggle('is-open', on);
    btn.setAttribute('aria-expanded', String(on));
    if (on) panel.removeAttribute('inert'); else panel.setAttribute('inert', '');
  };
  set(open);
  btn.addEventListener('click', () => { const on = btn.getAttribute('aria-expanded') !== 'true'; set(on); if (onToggle) onToggle(on); });
  return { el, btn, set };
}

// A chapter above that shuts can pull this one off the screen: bring its header back once the fold has moved.
function keepInView(el) {
  if (typeof el.scrollIntoView !== 'function') return;
  setTimeout(() => { if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' }); }, 380);
}

const nameOf = (app, topic) => topic.title[app.lang] || topic.title.en;

// One lesson. The line under the title says the level and what is going on; for a lesson that is not open yet a tap
// says there which one comes first.
function lessonRow(app, meta, topic, lv) {
  const t = app.t;
  const level = t(`level_${lv.level}`);
  const kind = lv.state !== 'todo' ? 'done' : lv.next ? 'next' : lv.open ? 'open' : 'later';
  const title = h('span', { class: 'ls-title' });
  const sub = h('span', { class: 'ls-sub' });
  const spoken = h('span', { class: 'sr' }, `${t(kind === 'later' ? 'chipState_later' : `chipState_${lv.state}`)}. `);
  const line = [level, kind === 'next' ? h('span', { class: 'ls-now' }, t('chipNext').toLowerCase()) : null,
    lv.partial ? h('span', {}, h('span', { 'aria-hidden': 'true' }, `${lv.partial.done}/${lv.partial.total}`), h('span', { class: 'sr' }, t('partsDone', lv.partial.done, lv.partial.total))) : null].filter(Boolean);
  const say = (bits) => sub.replaceChildren(...bits.flatMap((b, i) => (i ? [' · ', b] : [b])));
  say(line);
  const row = {
    lv, title, first: null,
    grown: (n) => say([...line, h('span', { class: 'ls-grown' }, t('grownNew', n))]),
    say,
    reset: () => { if (kind === 'later') say(line); },
  };
  row.el = h('button', {
    type: 'button', class: `ls-row ls-${kind}${lv.partial ? ' ls-started' : ''}`, 'data-lesson': lv.lessonId,
    onclick: () => { if (kind === 'later') row.closed(); else openLesson(app, meta, lv.lessonId); },
  },
  h('span', { class: 'ls-mark', 'aria-hidden': 'true' }, kind === 'done' ? ico(lv.state === 'owned' ? 'check-check' : 'check') : null),
  h('span', { class: 'ls-text' }, title, spoken, sub));
  return row;
}

// "What you learn here": what each level adds in this topic. The texts load at the first tap.
function learnHere(app, meta, topic) {
  const t = app.t;
  const id = `learn-${topic.id}`;
  const box = h('div', { class: 'learn-text', id, hidden: true });
  const btn = h('button', { type: 'button', class: 'btn btn-quiet small learn-btn', 'aria-expanded': 'false', 'aria-controls': id }, t('learnHere'));
  const show = (on) => { box.hidden = !on; btn.setAttribute('aria-expanded', String(on)); };
  btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-expanded') === 'true') { show(false); return; }
    if (box.childElementCount) { show(true); return; }
    loadOpeners(meta.subject).then((openers) => {
      const texts = [2, 3, 4].map((level) => [level, openerText(openers, `${meta.id}/${topic.id}`, level, app.lang)]).filter(([, x]) => x);
      if (!texts.length) { btn.remove(); return; }
      box.replaceChildren(...texts.flatMap(([level, text]) => [h('h3', {}, t('openerChanges', t(`level_${level}`))), h('p', {}, text)]));
      show(true);
    }, () => { if (typeof app.toast === 'function') app.toast(t('loadError')); });
  });
  return [btn, box];
}

// The chapters. The one with the next lesson is open, or the one he left open (`left`: its topic id, null when all were
// shut); opening another shuts it. `loaded`: lessonsOf's promise.
export function chapters(app, meta, model = pathModel(app.state, meta, app.lang), loaded = lessonsOf(app, meta), left = undefined) {
  const t = app.t;
  const all = [];
  const rows = [];
  const status = h('p', { class: 'sr', role: 'status' }); // says it too: a change inside a button is not read out
  const el = h('div', { class: 'topics chapters' }, model.topics.map((topic, i) => {
    const list = topic.lessons.map((lv) => lessonRow(app, meta, topic, lv));
    rows.push(...list);
    const first = list.find((r) => r.lv.state === 'todo');
    for (const r of list) {
      r.first = () => t('lessonFirst', first.title.textContent || t(`level_${first.lv.level}`));
      r.closed = () => { rows.forEach((x) => x.reset()); r.say([r.first()]); status.textContent = r.first(); };
    }
    const f = fold({
      cls: 'topic-row', id: `chapter-${topic.id}`, open: left === undefined ? topic.lessons.some((lv) => lv.next) : topic.id === left,
      head: [h('span', { class: 'ch-n', 'aria-hidden': 'true' }, String(i + 1)), h('span', { class: 'ch-name' }, nameOf(app, topic)),
        h('span', { class: 'ch-bars' }, topic.lessons.map((lv) => h('i', { class: lv.state !== 'todo' ? 'on' : '' })), h('span', { class: 'sr' }, t('chapterDone', topic.passed, topic.total)))],
      body: [list.map((r) => r.el), learnHere(app, meta, topic)],
      onToggle: (on) => { if (!on) return; for (const x of all) if (x !== f) x.set(false); keepInView(f.el); },
    });
    all.push(f);
    return f.el;
  }), status);
  loaded.then((lessons) => {
    for (const r of rows) {
      const lesson = lessons && lessons.get(r.lv.lessonId);
      r.title.textContent = lesson ? lesson.title : t(`level_${r.lv.level}`);
      const n = lesson ? newQuestions(app.state, meta.subject, lesson) : 0;
      if (n) r.grown(n);
    }
  });
  return el;
}
