// The Prestaties map (perf wiring plan, F3). Three zones, one per field (FIELDS in
// src/content/courses/index.js): direction, data and decisions, people and rhythm. No road;
// within a zone the places run in the order of the field. Plain data: the drawer is
// src/ui/subjectmap.js, the rules are checkMap in validate.js.
import { phoneLayout, wideLayout } from './layout.js';

const LABEL = {
  'perf.field.direction': { en: 'Direction', nl: 'Richting' },
  'perf.field.data': { en: 'Data and decisions', nl: 'Data en besluiten' },
  'perf.field.people': { en: 'People and rhythm', nl: 'Mensen en ritme' },
};
const sec = (field, rows) => ({ field, label: LABEL[field], rows });

const WIDE = wideLayout('perf', [
  sec('perf.field.direction', [
    { h: 104, items: [['perf.goals', 'gate'], ['perf.kpis', 'dashboard']] }]),
  sec('perf.field.data', [
    { h: 104, items: [['perf.data', 'server'], ['perf.variation', 'board'], ['perf.dashboards', 'dashboard']] }]),
  sec('perf.field.people', [
    { h: 104, items: [['perf.rhythm', 'whiteboard'], ['perf.behaviour', 'desk'], ['perf.conversation', 'handshake']] }]),
]);

// The phone: rows of two; the third place of a zone gets its own row.
const PHONE = phoneLayout([
  sec('perf.field.direction', [
    { cols: 2, h: 58, items: [['perf.goals', 'gate'], ['perf.kpis', 'dashboard']] }]),
  sec('perf.field.data', [
    { cols: 2, h: 58, items: [['perf.data', 'server'], ['perf.variation', 'board']] },
    { cols: 1, h: 58, items: [['perf.dashboards', 'dashboard']] }]),
  sec('perf.field.people', [
    { cols: 2, h: 58, items: [['perf.rhythm', 'whiteboard'], ['perf.behaviour', 'desk']] },
    { cols: 1, h: 58, items: [['perf.conversation', 'handshake']] }]),
]);

export default { ...WIDE, phone: PHONE };
