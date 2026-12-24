// The progress the subject map can draw (UI phase 5): per place the levels passed of its module, per zone the sum.
// No screen draws the map any more (24 Dec, the subject page is cards); the drawer and its rules stay for the films.
import { zoneGroups } from '../../src/ui/coursehome.js';
import { MODULES, FIELDS, isComing } from '../../src/content/courses/index.js';
import { levelsDone } from '../../src/core/course.js';

// Passed lessons over some modules (a topic level is one lesson).
const sum = (state, metas) => metas.map((m) => levelsDone(state, m)).reduce((a, m) => ({ done: a.done + m.done, total: a.total + m.total }), { done: 0, total: 0 });

// `lang`: the spoken line of a place, for the screen reader.
export function mapProgress(state, subject, map, lang, modules = MODULES) {
  const places = {};
  const zones = {};
  for (const g of zoneGroups(subject, map, FIELDS, modules) || []) {
    for (const m of g.modules) {
      const { done, total } = levelsDone(state, m);
      places[m.id] = isComing(m) ? { done: 0, total: 0, label: lang === 'nl' ? 'komt nog' : 'to come', soon: true } : { done, total, label: lang === 'nl' ? `${done} van ${total} niveaus gehaald` : `${done} of ${total} levels passed` };
    }
    const live = g.modules.filter((m) => !isComing(m));
    if (live.length) zones[g.field.id] = sum(state, live);
  }
  return { places, zones };
}
