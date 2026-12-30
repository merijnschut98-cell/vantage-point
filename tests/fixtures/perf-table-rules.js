// The table rules of the perf id move (design 3.4), as one checker. Rule 8 is content: Task 13.
// tableProblems(waves, { shipped, plan, modulesAt, oldQuestions }) -> one message per broken rule.
const has = (o, k) => o !== null && typeof o === 'object' && Object.hasOwn(o, k);
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const idx = (r) => (/^r\d+$/.test(r) ? Number(r.slice(1)) : -1);
const target = (spec) => (typeof spec === 'string' ? spec : spec && typeof spec.seed === 'string' ? spec.seed : null);
const lessonsOf = (mods) => new Set((mods || []).flatMap((m) => m.lessons || []));
const moduleOf = (mods, lesson) => (mods || []).find((m) => (m.lessons || []).includes(lesson));

export function tableProblems(waves, { shipped = null, plan = null, modulesAt = null, oldQuestions = {} } = {}) {
  const out = [];
  const bad = (rule, msg) => out.push(`rule ${rule}: ${msg}`);
  const isFix = (b) => typeof b.wave === 'string';
  waves = waves.map((b, i) => (isFix(b) || (b.lessons && typeof b.lessons === 'object') ? b : (bad(2, `block ${i} (${b.wave}) has no lessons`), { ...b, lessons: {} })));
  const wavesOnly = waves.filter((b) => !isFix(b));
  const unknown = new Set();
  const countOf = (o, listed) => {
    if (!has(oldQuestions, o) && !unknown.has(o)) { unknown.add(o); bad(3, `cannot check the slots of ${o}: it is missing from oldQuestions`); }
    return Math.max(oldQuestions[o] || 0, ...Object.keys(listed).map((r) => idx(r) + 1));
  };

  // 1. append-only, withdrawn blocks kept
  if (shipped) {
    const active = shipped.blocks.filter((b) => !b.withdrawn).map(({ withdrawn, ...b }) => b);
    if (JSON.stringify(waves) !== JSON.stringify(active)) bad(1, 'the table is not the shipped blocks without the withdrawn ones, in order');
  }

  // 2. sources are pm.perform.*, targets are perf.* in the block's module (and in MODULES from its wave on)
  waves.forEach((b, i) => {
    for (const [o, n] of Object.entries(b.lessons || {})) {
      if (!/^pm\.perform\.[a-z0-9._-]+$/.test(o)) bad(2, `source ${o} is not a pm.perform.* id`);
      if (!/^perf\.[a-z0-9._-]+$/.test(n) || !n.startsWith(`${b.module}.`)) bad(2, `target ${n} is not a lesson of ${b.module}`);
      if (modulesAt && !lessonsOf(modulesAt(i + 1)).has(n)) bad(2, `target ${n} is not in MODULES from wave ${b.wave}`);
    }
  });

  // 3. injective on lessons, and on slots (unlisted slots count)
  const seenTarget = new Map();
  for (const b of wavesOnly) for (const [o, n] of Object.entries(b.lessons)) {
    if (seenTarget.has(n)) bad(3, `${o} and ${seenTarget.get(n)} share the target ${n}`);
    seenTarget.set(n, o);
  }
  for (const b of wavesOnly) for (const o of Object.keys(b.lessons)) {
    const listed = has(b.slots, o) ? b.slots[o] : {};
    const count = countOf(o, listed);
    const used = new Map();
    for (let i = 0; i < count; i++) {
      const spec = has(listed, `r${i}`) ? listed[`r${i}`] : `r${i}`;
      const t = target(spec);
      if (t === null) { bad(3, `${o}#r${i} has a target that is neither a slot nor a seed`); continue; }
      if (used.has(t)) bad(3, `${o}#r${used.get(t)} and ${o}#r${i} share the target slot ${t}`);
      used.set(t, i);
    }
  }

  // 4. no chains
  const sources = new Set(wavesOnly.flatMap((b) => Object.keys(b.lessons)));
  for (const n of seenTarget.keys()) if (sources.has(n)) bad(4, `${n} is a target and a source`);

  // 5. a wave moves all old lessons of its module at once; one block per module
  const mods = new Set();
  for (const b of wavesOnly) {
    if (mods.has(b.module)) bad(5, `${b.module} has two wave blocks`);
    mods.add(b.module);
    if (plan) {
      const want = Object.fromEntries(plan.rows.filter((r) => r.module === b.module).map((r) => [r.old, r.new]));
      if (JSON.stringify(Object.entries(want).sort()) !== JSON.stringify(Object.entries(b.lessons).sort())) bad(5, `${b.module} does not move exactly the planned lessons`);
    }
  }

  // 6. no target that was used by a withdrawn block, or existed before its wave
  if (shipped) {
    const gone = new Set(shipped.blocks.filter((b) => b.withdrawn).flatMap((b) => Object.values(b.lessons || {})));
    for (const n of seenTarget.keys()) if (gone.has(n)) bad(6, `${n} was the target of a withdrawn block`);
  }
  if (modulesAt) waves.forEach((b, i) => {
    const before = lessonsOf(modulesAt(i));
    for (const n of Object.values(b.lessons || {})) if (before.has(n)) bad(6, `${n} existed before wave ${b.wave}`);
  });

  // 7. seedDue on every block
  for (const b of waves) if (typeof b.seedDue !== 'string' || !DAY.test(b.seedDue)) bad(7, `block ${b.wave} has no seedDue day`);

  // 9. fix blocks only add pairs to fresh target indices
  const lessonMap = new Map();
  const taken = new Map(); // new lesson -> Set of target indices
  waves.forEach((b, i) => {
    if (!isFix(b)) {
      for (const [o, n] of Object.entries(b.lessons)) {
        lessonMap.set(o, n);
        const listed = has(b.slots, o) ? b.slots[o] : {};
        const count = countOf(o, listed);
        const set = taken.get(n) || new Set();
        for (let q = 0; q < count; q++) set.add(target(has(listed, `r${q}`) ? listed[`r${q}`] : `r${q}`));
        taken.set(n, set);
      }
      return;
    }
    if (!/^\d+-fix\d+$/.test(String(b.wave))) bad(9, `block ${b.wave} is neither a wave nor a fix block`);
    if ('lessons' in b || 'module' in b) bad(9, `fix block ${b.wave} has lessons or a module`);
    for (const [o, slots] of Object.entries(b.slots || {})) {
      if (!lessonMap.has(o)) { bad(9, `fix block ${b.wave} names ${o}, which no earlier wave moved`); continue; }
      const n = lessonMap.get(o);
      const set = taken.get(n) || new Set();
      for (const [r, spec] of Object.entries(slots)) {
        const t = target(spec);
        if (t === null) { bad(9, `fix block ${b.wave}: ${o}#${r} has no target`); continue; }
        if (set.has(t)) bad(9, `fix block ${b.wave}: ${n}#${t} is already a target`);
        const mod = modulesAt && moduleOf(modulesAt(i), n);
        const have = mod && mod.questions ? mod.questions[n] : null;
        if (modulesAt && have == null) bad(9, `cannot check fix block ${b.wave}: no question count for ${n} in the release before it`);
        else if (have != null && idx(t) < have) bad(9, `fix block ${b.wave}: ${n}#${t} already exists as content`);
        set.add(t);
      }
      taken.set(n, set);
    }
  });
  return out;
}
