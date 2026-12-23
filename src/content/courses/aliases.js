// The perf id move: the table of old lesson ids and the new ids they become, one block per wave.
// No imports, so any module may use it. Pure.
//
// Shipped blocks are frozen forever: never edit or reorder one. A withdrawn block stays in
// tests/fixtures/alias-shipped.json with withdrawn: true (design 3.4, rule 1).
//
// Wave block: { wave: 1..7, module: 'perf.<slug>', seedDue: 'YYYY-MM-DD', lessons: { old: new },
//   slots?: { old: { r<i>: 'r<j>' | { seed: 'r<j>' } } } }; an unlisted slot carries its box at the same index.
// Fix block: { wave: '<k>-fix<n>', seedDue, slots } with no lessons and no module.
export const ALIAS_WAVES = Object.freeze([
  { wave: 1, module: 'perf.kpis', seedDue: '2027-01-04',
    lessons: { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.tree': 'perf.kpis.tree', 'pm.perform.kpicard': 'perf.kpis.kpicard', 'pm.perform.strategymap': 'perf.kpis.strategymap' },
    slots: { 'pm.perform.tree': { r0: { seed: 'r0' } }, 'pm.perform.strategymap': { r0: { seed: 'r0' } } } },
  { wave: 2, module: 'perf.goals', seedDue: '2027-01-05',
    lessons: { 'pm.perform.smart': 'perf.goals.smart', 'pm.perform.targets': 'perf.goals.targets', 'pm.perform.hoshin': 'perf.goals.hoshin', 'pm.perform.deming': 'perf.goals.deming' } },
  { wave: 3, module: 'perf.variation', seedDue: '2027-01-06',
    lessons: { 'pm.perform.signals': 'perf.variation.signals' } },
  { wave: 4, module: 'perf.dashboards', seedDue: '2027-01-07',
    lessons: { 'pm.perform.board': 'perf.dashboards.board' } },
  { wave: 5, module: 'perf.rhythm', seedDue: '2027-01-08',
    lessons: { 'pm.perform.rhythm': 'perf.rhythm.cadence', 'pm.perform.monthly': 'perf.rhythm.monthly' } },
  { wave: 6, module: 'perf.behaviour', seedDue: '2027-01-09',
    lessons: { 'pm.perform.gaming': 'perf.behaviour.gaming', 'pm.perform.campbell': 'perf.behaviour.campbell' } },
  { wave: 7, module: 'perf.conversation', seedDue: '2027-01-10',
    lessons: { 'pm.perform.dialogue': 'perf.conversation.dialogue', 'pm.perform.coach': 'perf.conversation.coach' } },
]);

const has = (o, k) => o !== null && typeof o === 'object' && Object.hasOwn(o, k);

// old lesson id -> new lesson id, over all wave blocks.
export function lessonAlias(waves = ALIAS_WAVES) {
  const pairs = [];
  for (const b of waves) if (b && b.lessons && typeof b.lessons === 'object') pairs.push(...Object.entries(b.lessons));
  return Object.fromEntries(pairs);
}

// The new id for an old lesson id, else the id itself.
export function canonical(waves, lessonId) {
  const map = lessonAlias(waves);
  return has(map, lessonId) ? map[lessonId] : lessonId;
}

const SLOT = /^(.+)#r(\d+)$/;
const entryTarget = (newLesson, block, spec) => {
  if (typeof spec === 'string') return { id: `${newLesson}#${spec}`, carry: true };
  if (spec && typeof spec === 'object' && typeof spec.seed === 'string') return { id: `${newLesson}#${spec.seed}`, seed: block.seedDue };
  return null;
};

// The targets of an old question slot ('<old>#r<i>'): the pair from the block that moves the lesson,
// then one per later block that lists the slot, in table order. [] for anything else.
export function slotTargets(waves, oldQuestionId) {
  if (typeof oldQuestionId !== 'string') return [];
  const m = SLOT.exec(oldQuestionId);
  if (!m) return [];
  const [, old, i] = m;
  const slot = `r${i}`;
  const list = Array.isArray(waves) ? waves : [];
  const at = list.findIndex((b) => b && b.lessons && has(b.lessons, old));
  if (at < 0) return [];
  const newLesson = list[at].lessons[old];
  const out = [];
  list.forEach((b, k) => {
    if (k < at || !b) return;
    const own = b.slots && has(b.slots, old) && b.slots[old] && typeof b.slots[old] === 'object' ? b.slots[old] : null;
    const spec = own && has(own, slot) ? own[slot] : undefined;
    if (k === at && spec === undefined) { out.push({ id: `${newLesson}#${slot}`, carry: true }); return; }
    if (spec === undefined) return;
    const t = entryTarget(newLesson, b, spec);
    if (t) out.push(t);
  });
  if (!out.length) out.push({ id: `${newLesson}#${slot}`, carry: true });
  return out;
}
