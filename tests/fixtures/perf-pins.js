// Pin helpers shared by tests/progresskeep.test.js and tests/perf-content.test.js. They live here, not in a
// .test.js, because importing one test file from another runs all its tests twice.
import fs from 'node:fs';
import { kindOf } from '../../src/core/questionkinds.js';
import { slotTargets } from '../../src/content/courses/aliases.js';

const fixture = (name) => JSON.parse(fs.readFileSync(new URL(`./${name}`, import.meta.url), 'utf8'));
const retyped = fixture('micro-retyped-slots.json').slots;

// The problems of one pinned lesson's recall in one language; [] when the pins are kept.
export function slotProblems(id, lang, want, recall, retypedSlots = retyped) {
  const out = [];
  if (recall.length < want.length) out.push(`${lang} ${id}: recall has ${recall.length} questions, ${want.length} are pinned (the list is append-only)`);
  want.forEach((w, n) => {
    const q = recall[n];
    if (!q) return;
    const at = `${lang} ${id}#r${n}`;
    const listed = !!retypedSlots[`${id}#r${n}`];
    if (w.kind === 'num') {
      if (listed && !('number' in q)) {
        // retyped on purpose: it must still be a tap question
        if (!['mc', 'best'].includes(kindOf(q))) out.push(`${at}: a retyped slot becomes mc or best, not ${kindOf(q)}`);
      } else if (!('number' in q)) out.push(`${at}: was numeric (list it in micro-retyped-slots.json with a reason to retype it)`);
      else if (q.number !== w.number) out.push(`${at}: number changed`);
    } else {
      // v18: best is MC-shaped, so a rewritten slot may become best and keeps its key position;
      // all, gap, order and match belong in the test banks and in appended slots, not in a pinned recall slot.
      if (!['mc', 'best'].includes(kindOf(q))) out.push(`${at}: was multiple choice, is now ${kindOf(q)}`);
      else if ('number' in q) out.push(`${at}: was multiple choice`);
      else if (q.options.indexOf(q.answer) !== w.answerIndex) out.push(`${at}: answer position changed`);
    }
  });
  return out;
}

// The pins of the lessons the alias table moves, checked on the new ids. For each pinned lesson and slot n:
// the targets of '<id>#r<n>' (the slot itself when no block moves the lesson); a seed target is free; a carry
// target at '<newId>#r<j>' must satisfy the pin against recall[j] of the new lesson. The retype list stays
// keyed by the old slot. recallOf(lang, lessonId) gives the recall list under the current id, or null.
export function aliasPinProblems(pins, waves, recallOf, retypedSlots = retyped) {
  const out = [];
  for (const id of Object.keys(pins)) {
    for (const lang of ['en', 'nl']) {
      const pin = pins[id][lang];
      if (!pin) { out.push(`${lang} ${id}: no pin for this language`); continue; }
      pin.recall.forEach((w, n) => {
        const found = slotTargets(waves, `${id}#r${n}`);
        const targets = found.length ? found : [{ id: `${id}#r${n}`, carry: true }];
        for (const t of targets) {
          if (!t.carry) continue;
          const m = /^(.+)#r(\d+)$/.exec(t.id);
          const recall = recallOf(lang, m[1]);
          if (!recall) { out.push(`${lang} ${m[1]}: missing (the pin of ${id}#r${n} cannot be checked)`); continue; }
          const j = Number(m[2]);
          if (!recall[j]) { out.push(`${lang} ${t.id}: slot missing (the pin of ${id}#r${n})`); continue; }
          const want = []; want[n] = w;
          const rec = []; rec[n] = recall[j];
          out.push(...slotProblems(id, lang, want, rec, retypedSlots).map((p) => (t.id === `${id}#r${n}` ? p : `${p} [carried to ${t.id}]`)));
        }
      });
    }
  }
  return out;
}
