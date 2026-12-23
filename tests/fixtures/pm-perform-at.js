// The shape of pm.perform after each wave of the perf id move (perf wiring, F10). ENTRY is a frozen copy of the
// index entry as it was before wave 1; do not update it when the index changes.
import fs from 'node:fs';

const PLAN = JSON.parse(fs.readFileSync(new URL('./perf-alias-plan.json', import.meta.url), 'utf8')).rows;
const WAVES = new Set(PLAN.map((r) => r.wave));

export const ENTRY = {
  id: 'pm.perform', subject: 'pm', track: 'project', level: 3,
  title: { en: 'Performance management', nl: 'Sturen op prestaties' },
  blurb: { en: 'Indicators that steer, goals and targets, the performance conversation and behaviour, and a rhythm of boards and reviews that lasts.', nl: 'Indicatoren die sturen, doelen en targets, het prestatiegesprek en gedrag, en een ritme van borden en overleggen dat blijft.' },
  topics: [
    { id: 'indicators', title: { en: 'Indicators that steer', nl: 'Indicatoren die sturen' }, levels: ['pm.perform.kpis', 'pm.perform.tree', 'pm.perform.kpicard', 'pm.perform.strategymap'] },
    { id: 'targets', title: { en: 'Goals and targets', nl: 'Doelen en targets' }, levels: ['pm.perform.smart', 'pm.perform.targets', 'pm.perform.hoshin', 'pm.perform.deming'] },
    { id: 'behaviour', title: { en: 'The performance conversation and behaviour', nl: 'Het prestatiegesprek en gedrag' }, levels: ['pm.perform.dialogue', 'pm.perform.gaming', 'pm.perform.campbell', 'pm.perform.coach'] },
    { id: 'rhythm', title: { en: 'Rhythm and system', nl: 'Ritme en systeem' }, levels: ['pm.perform.board', 'pm.perform.rhythm', 'pm.perform.monthly', 'pm.perform.signals'] },
  ],
  lessons: [
    'pm.perform.kpis', 'pm.perform.tree', 'pm.perform.kpicard', 'pm.perform.strategymap',
    'pm.perform.smart', 'pm.perform.targets', 'pm.perform.hoshin', 'pm.perform.deming',
    'pm.perform.dialogue', 'pm.perform.gaming', 'pm.perform.campbell', 'pm.perform.coach',
    'pm.perform.board', 'pm.perform.rhythm', 'pm.perform.monthly', 'pm.perform.signals',
  ],
  questions: {
    'pm.perform.kpis': 4, 'pm.perform.tree': 4, 'pm.perform.kpicard': 4, 'pm.perform.strategymap': 4,
    'pm.perform.smart': 4, 'pm.perform.targets': 4, 'pm.perform.hoshin': 4, 'pm.perform.deming': 4,
    'pm.perform.dialogue': 4, 'pm.perform.gaming': 4, 'pm.perform.campbell': 4, 'pm.perform.coach': 4,
    'pm.perform.board': 4, 'pm.perform.rhythm': 4, 'pm.perform.monthly': 4, 'pm.perform.signals': 4,
  },
};

// The numbers of the waves whose module block is in the table. A fix block has a text as its number.
export const shippedIn = (blocks) => new Set(blocks.filter((b) => typeof b.wave === 'number' && !b.withdrawn).map((b) => b.wave));

// The entry as it must be when the waves in `shipped` are live: null when it must be gone.
export function pmPerformAt(shipped) {
  if (!shipped.size) return structuredClone(ENTRY);
  if ([...WAVES].every((w) => shipped.has(w))) return null;
  const gone = new Set(PLAN.filter((r) => shipped.has(r.wave)).map((r) => r.old));
  const { topics, ...rest } = structuredClone(ENTRY);
  const lessons = rest.lessons.filter((l) => !gone.has(l));
  return { ...rest, retiring: true, lessons, questions: Object.fromEntries(lessons.map((l) => [l, rest.questions[l]])) };
}

// A module list of today with pm.perform back in it, as an app from before wave 7 has it.
export const withPerform = (modules, entry = ENTRY) => (modules.some((m) => m.id === entry.id)
  ? modules.map((m) => (m.id === entry.id ? entry : m)) : [...modules, entry]);
