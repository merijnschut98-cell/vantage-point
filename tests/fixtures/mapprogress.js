// The progress the subject map can draw (UI phase 5): per place the levels passed of its module, per zone the sum.
// No screen draws the map any more (24 Dec, the subject page is cards); the drawer and its rules stay for the films.
import { zoneGroups } from '../../src/ui/coursehome.js';
import { MODULES, FIELDS, isComing } from '../../src/content/courses/index.js';
import { levelsDone } from '../../src/core/course.js';
import { trackProgress } from '../../src/core/layout.js';

export function mapProgress(state, subject, map, t, modules = MODULES) {
  const places = {};
  const zones = {};
  for (const g of zoneGroups(subject, map, FIELDS, modules) || []) {
    for (const m of g.modules) {
      const { done, total } = levelsDone(state, m);
      places[m.id] = isComing(m) ? { done: 0, total: 0, label: t('mapSoon'), soon: true } : { done, total, label: t('mapPlaceProgress', done, total) };
    }
    const live = g.modules.filter((m) => !isComing(m));
    if (live.length) zones[g.field.id] = trackProgress(state, live);
  }
  return { places, zones };
}
