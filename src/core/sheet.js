// The cheat sheet (Spiekkaart, design docs/superpowers/specs/2026-12-24-cheat-sheet-design.md): its cards from the
// sheet file, the module's index entry and his lesson progress. Pure, and it writes nothing: of the stored state only
// "is this lesson finished?" is read, as true or false.
import { isDone } from './known.js';

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function lessonsIn(state, subject) {
  const lessons = state && state.courses && state.courses[subject] && state.courses[subject].lessons;
  return isObj(lessons) ? lessons : {};
}

// The lessons a topic's card asks for: Basis and Werkkennis.
const early = (topic) => topic.levels.slice(0, 2);
const firstOpen = (state, meta, topic) => early(topic).find((id) => !isDone(lessonsIn(state, meta.subject)[id])) || null;

export const topicOpen = (state, meta, topic) => firstOpen(state, meta, topic) === null;

export function sheetCards(sheet, meta, state, lang) {
  if (!sheet || !meta || !meta.topics) return [];
  const l = lang === 'en' ? 'en' : 'nl';
  const topics = sheet.topics.map((s) => ({ s, mt: meta.topics.find((t) => t.id === s.id) })).filter((x) => x.mt).map(({ s, mt }) => {
    const nextLesson = firstOpen(state, meta, mt);
    const open = nextLesson === null;
    const shut = (value) => (open ? value() : null);
    return {
      kind: 'topic', topicId: mt.id, title: mt.title[l] || mt.title.en, open, nextLesson,
      core: shut(() => s.core.t[l]),
      ask: s.ask.t[l],
      num: shut(() => (s.num ? s.num.t[l] : null)),
      warn: shut(() => s.warn.t[l]),
      model: shut(() => s.model || null), // a model card id (src/content/courses/models/)
      // In Dutch the English word beside it, as the glossary does: he hears both at work.
      terms: shut(() => s.terms.map((x) => ({ term: x.t[l], en: l === 'nl' && x.t.en.toLowerCase() !== x.t.nl.toLowerCase() ? x.t.en : null, def: x.d[l] }))),
    };
  });
  const lines = topics.map((c) => ({ topicId: c.topicId, title: c.title, text: c.core, open: c.open }));
  return [{ kind: 'core', lines }, ...topics];
}
