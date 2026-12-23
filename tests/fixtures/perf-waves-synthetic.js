// A synthetic table for the perf id move: nine shipped blocks (one withdrawn, one fix), the module lists of
// each release, and the old lesson sizes. Tests use it in place of the real, empty ALIAS_WAVES.
// A "wave-k client" is today's code with wavesAt(k) and modulesAt(k).
import { ENTRY } from './pm-perform-at.js';

const deepFreeze = (o) => { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
const pairs = (module, slugs) => Object.fromEntries(slugs.map((s) => [`pm.perform.${s}`, `${module}.${s}`]));

export const SHIPPED = deepFreeze([
  { wave: 1, module: 'perf.kpis', seedDue: '2027-01-15', lessons: { 'pm.perform.kpis': 'perf.kpis.steer', 'pm.perform.tree': 'perf.kpis.tree', 'pm.perform.kpicard': 'perf.kpis.kpicard', 'pm.perform.strategymap': 'perf.kpis.strategymap' },
    slots: { 'pm.perform.strategymap': { r0: { seed: 'r0' } }, 'pm.perform.tree': { r1: 'r3', r3: 'r1' } } },
  { wave: 2, module: 'perf.goals', seedDue: '2027-02-01', lessons: pairs('perf.goals', ['smart', 'targets', 'hoshin', 'deming']) },
  { wave: 3, module: 'perf.variation', seedDue: '2027-02-15', lessons: { 'pm.perform.signals': 'perf.variation.noise' }, withdrawn: true },
  { wave: 3, module: 'perf.variation', seedDue: '2027-03-01', lessons: { 'pm.perform.signals': 'perf.variation.signals' } },
  { wave: 4, module: 'perf.dashboards', seedDue: '2027-03-15', lessons: pairs('perf.dashboards', ['board']) },
  { wave: 5, module: 'perf.rhythm', seedDue: '2027-04-01', lessons: { 'pm.perform.rhythm': 'perf.rhythm.cadence', 'pm.perform.monthly': 'perf.rhythm.monthly' } },
  { wave: 6, module: 'perf.behaviour', seedDue: '2027-04-15', lessons: pairs('perf.behaviour', ['gaming', 'campbell']) },
  { wave: 7, module: 'perf.conversation', seedDue: '2027-05-01', lessons: pairs('perf.conversation', ['dialogue', 'coach']) },
  { wave: '1-fix1', seedDue: '2027-05-15', slots: { 'pm.perform.strategymap': { r0: { seed: 'r4' } } } },
]);

// The table a client holds: the shipped blocks without the withdrawn one.
export const WAVES = deepFreeze(SHIPPED.filter((b) => !b.withdrawn));
export const RELEASES = 8;
export const wavesAt = (k) => WAVES.slice(0, k);

// pm.perform as it was before wave 1 (frozen): the live entry loses lessons with every wave.
const live = ENTRY;
export const OLD_QUESTIONS = Object.fromEntries(live.lessons.map((l) => [l, 4]));

const text = (en, nl = en) => ({ en, nl });
const PLAN_LESSONS = ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4'].map((x) => `pm.plan.${x}`);
const planModule = () => ({
  id: 'pm.plan', subject: 'pm', track: 'project', level: 1, title: text('Planning', 'Plannen'), blurb: text('A plan module.', 'Een planmodule.'),
  topics: ['a', 'b'].map((t) => ({ id: t, title: text(`Topic ${t}`, `Onderwerp ${t}`), levels: [1, 2, 3, 4].map((n) => `pm.plan.${t}${n}`) })),
  lessons: [...PLAN_LESSONS], questions: Object.fromEntries(PLAN_LESSONS.map((l) => [l, 4])),
});

export function modulesAt(k) {
  const waves = wavesAt(k);
  const moved = new Set(waves.flatMap((b) => Object.keys(b.lessons || {})));
  const fixed = waves.some((b) => b.wave === '1-fix1');
  const out = [planModule()];
  if (k < 7) {
    const base = { id: live.id, subject: live.subject, track: live.track, level: live.level, title: structuredClone(live.title), blurb: structuredClone(live.blurb) };
    if (k === 0) out.push({ ...base, topics: structuredClone(live.topics), lessons: [...live.lessons], questions: structuredClone(live.questions) });
    else {
      const keep = live.lessons.filter((l) => !moved.has(l));
      out.push({ ...base, retiring: true, lessons: keep, questions: Object.fromEntries(keep.map((l) => [l, live.questions[l]])) });
    }
  }
  for (const b of waves) {
    if (!b.module) continue;
    const lessons = Object.values(b.lessons);
    const questions = Object.fromEntries(lessons.map((n) => [n, 4]));
    if (b.module === 'perf.kpis') { questions['perf.kpis.steer'] = 5; if (fixed) questions['perf.kpis.strategymap'] = 5; }
    const slug = b.module.slice('perf.'.length);
    out.push({ id: b.module, subject: 'perf', track: 'direction', level: 1, title: text(`Perf ${slug}`, `Perf ${slug}`), blurb: text(`The ${slug} module.`, `De module ${slug}.`),
      lessons, questions, ...(b.module === 'perf.kpis' ? { parts: { 'perf.kpis.steer': ['a', 'b', 'c'] } } : {}) });
  }
  return out;
}

// The era in which the withdrawn block (signals -> noise) was live: that block, unmarked, and the matching modules.
export const withdrawnEra = (() => {
  const { withdrawn, ...unmarked } = SHIPPED[2];
  const modules = modulesAt(2);
  const pm = modules.find((m) => m.id === 'pm.perform');
  pm.lessons = pm.lessons.filter((l) => l !== 'pm.perform.signals');
  delete pm.questions['pm.perform.signals'];
  modules.push({ id: 'perf.variation', subject: 'perf', track: 'direction', level: 1, title: text('Perf variation'), blurb: text('The variation module.'),
    lessons: ['perf.variation.noise'], questions: { 'perf.variation.noise': 4 } });
  return { waves: [SHIPPED[0], SHIPPED[1], deepFreeze(unmarked)], modules };
})();
