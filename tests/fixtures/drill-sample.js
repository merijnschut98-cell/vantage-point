// The sample split lesson with a drill in its first part (speak-words-contract, "A part that starts a drill").
import { sampleModule, sampleLesson, LESSON_ID } from './micro-sample.js';

export const DRILL = { id: 'real', promptId: 'work:w01' };
export const DRILL_PART = 'push';

export function drillLesson(lang = 'nl', drill = DRILL) {
  const lesson = sampleLesson(lang);
  return { ...lesson, parts: lesson.parts.map((p) => (p.id === DRILL_PART ? { ...p, drill: { ...drill } } : p)) };
}
export const drillModule = (lang = 'nl', drill = DRILL) => ({ ...sampleModule(lang), lessons: [drillLesson(lang, drill)] });
export { LESSON_ID };
