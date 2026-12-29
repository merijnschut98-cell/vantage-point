// Hard cases, the pure core (design 2026-12-18, 9.2 and 9.5; rulings of 23 December).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  startRun, choose, cleanRun, readRun, mergeRuns, picksOf, currentStep, isDone, flagsOf, optionOrder, stepView,
  dossierOf, scoreStep, scoreCase, bandOf, endingOf, reviewOf, takeawayLinks, caseOpen, caseXp, MAX_ENDINGS,
} from '../src/core/cases.js';
import { CASES, loadCase } from '../src/content/cases/index.js';
import { MODULES } from '../src/content/courses/index.js';

const load = async (id, lang = 'nl') => loadCase(id, lang);
const pump = await load('eng.case.pomphuis');
const change = await load('pm.case.omstellen');

const combos = (list, n) => (n === 0 ? [[]] : list.flatMap((x, i) => combos(list.slice(i + 1), n - 1).map((r) => [x, ...r])));
const picksFor = (s) => (s.kind === 'ask' ? combos(s.options.map((o) => o.id), s.pick) : s.options.map((o) => [o.id]));
// Plays the picks ('a' or 'ab' per step) from the start.
const play = (c, picks, seed = 1) => c.steps.reduce((run, s, i) => (picks[i] ? choose(c, run, s.id, picks[i].split('')) : run), startRun(c, seed));
const opt = (c, stepId, id) => c.steps.find((s) => s.id === stepId).options.find((o) => o.id === id);

// A small case to test one rule at a time.
const mini = () => ({
  id: 'x.case.mini',
  v: 1,
  steps: [
    { id: 's1', kind: 'choose', options: [{ id: 'a', tier: 'best', then: 't', sets: [] }, { id: 'b', tier: 'harm', then: 't', sets: ['f1', 'f2', 'f3'] }] },
    ...['s2', 's3', 's4'].map((id) => ({ id, kind: 'choose', options: [{ id: 'a', tier: 'best', then: 't' }, { id: 'b', tier: 'ok', then: 't' }] })),
    { id: 's5', kind: 'ask', pick: 2, options: [{ id: 'a', tier: 'best', answer: 'A', if: { f1: 'extra' } }, { id: 'b', tier: 'risky', answer: 'B' }, { id: 'c', tier: 'ok', answer: 'C' }] },
  ],
  ending: { variants: [{ flag: 'f1', month: 6, text: 'one' }, { flag: 'f2', month: 1, text: 'two' }, { flag: 'f3', month: 1, text: 'three' }], default: 'fine' },
});

test('a new run is a seed and no picks', () => {
  assert.deepEqual(startRun(pump, 5), { s: 5, v: 1, n: 1, p: '' });
  assert.equal(startRun(pump, -1).s, 4294967295);
  assert.equal(startRun(pump, NaN).s, 0);
  assert.equal(startRun(pump, 1, 2).n, 3, 'the third play');
});

test('choose appends one step at a time and ignores what does not fit', () => {
  const c = mini();
  let run = startRun(pump, 1);
  assert.equal(currentStep(c, run).id, 's1');
  assert.equal(choose(c, run, 's2', 'a'), run, 'not the current step');
  assert.equal(choose(c, run, 's1', 'z'), run, 'unknown option');
  assert.equal(choose(c, run, 's1', ['a', 'b']), run, 'choose takes one');
  assert.equal(choose(c, run, 's1', []), run);
  assert.equal(choose(c, run, 's1', null), run);
  run = choose(c, run, 's1', 'a');
  assert.deepEqual(run, { s: 1, v: 1, n: 1, p: 'a' });
  assert.equal(choose(c, run, 's1', 'b'), run, 'a double tap changes nothing');
  run = play(c, ['a', 'a', 'a', 'a']);
  assert.equal(choose(c, run, 's5', 'a'), run, 'ask takes two');
  assert.equal(choose(c, run, 's5', ['a', 'a']), run, 'two different ones');
  run = choose(c, run, 's5', ['c', 'a']);
  assert.equal(run.p, 'a.a.a.a.ac', 'ask picks are stored in one order');
  assert.ok(isDone(c, run));
  assert.equal(currentStep(c, run), null);
  assert.equal(choose(c, run, 's5', ['a', 'b']), run);
  assert.deepEqual(picksOf(c, run).s5, ['a', 'c']);
});

test('scoring: tiers to points, the ask mean, the bands at 65 and 85 percent', () => {
  const c = mini();
  const s = c.steps[4];
  assert.deepEqual(scoreStep(s, ['a', 'b']), { points: 2, tier: 'ok' });
  assert.deepEqual(scoreStep(s, ['a', 'c']), { points: 2.5, tier: 'ok' });
  assert.deepEqual(scoreStep(c.steps[0], ['b']), { points: 0, tier: 'harm' });
  assert.deepEqual(scoreStep({ kind: 'ask', options: [{ id: 'a', tier: 'best' }, { id: 'b', tier: 'harm' }] }, ['a', 'b']), { points: 1.5, tier: 'harm' });
  assert.equal(bandOf(51, 60, false), 'strong'); // 85
  assert.equal(bandOf(50.5, 60, false), 'defensible');
  assert.equal(bandOf(39, 60, false), 'defensible'); // 65
  assert.equal(bandOf(38.5, 60, false), 'learning');
  assert.equal(bandOf(60, 60, true), 'defensible', 'a harmful choice is never strong');
  assert.equal(bandOf(60, 60, 1), 'defensible');
  assert.equal(bandOf(60, 60, 2), 'learning', 'two harmful choices are never defensible');
  assert.equal(bandOf(60, 60, 5), 'learning');
  const c2 = mini();
  assert.equal(scoreCase(c2, play(c2, ['a', 'a', 'a', 'a', 'ab'])).percent, 93);
  assert.equal(scoreCase(c2, play(c2, ['b', 'a', 'a', 'a', 'ac'])).harmed, true);
  assert.equal(scoreCase(c2, play(c2, ['a'])), null, 'no result before the end');
});

test('flags come from the picks, and only from earlier steps for a step', () => {
  const c = mini();
  assert.deepEqual(flagsOf(c, startRun(pump, 1)), []);
  const run = play(c, ['b']);
  assert.deepEqual(flagsOf(c, run), ['f1', 'f2', 'f3']);
  assert.deepEqual(flagsOf(c, run, 's1'), []);
});

test('endings: default, at most two, the first of the file, the rest named with the step that caused it', () => {
  const c = mini();
  const good = endingOf(c, play(c, ['a', 'a', 'a', 'a', 'ab']));
  assert.deepEqual(good, { shown: [], hidden: [], texts: ['fine'], lastThen: null, lastAnswers: [{ text: undefined, answer: 'A' }, { text: undefined, answer: 'B' }] });
  const bad = endingOf(c, play(c, ['b', 'a', 'a', 'a', 'ab']));
  assert.equal(MAX_ENDINGS, 2);
  assert.deepEqual(bad.texts, ['two', 'one'], 'the first two of the file, told in the order of time');
  assert.deepEqual(bad.hidden, [{ flag: 'f3', text: 'three', stepId: 's1' }]);
  assert.equal(endingOf(c, play(c, ['b'])), null);
});

test('the ask answer carries its if line when the flag is set, and goes into the dossier', () => {
  const c = mini();
  assert.deepEqual(dossierOf(c, play(c, ['b', 'a', 'a', 'a', 'ab']))[0], { stepId: 's5', optionId: 'a', text: undefined, answer: 'A', extra: ['extra'] });
  assert.deepEqual(dossierOf(c, play(c, ['a', 'a', 'a', 'a', 'ab']))[0].extra, []);
});

test('the step view shows the reaction to the previous choice and the if lines that apply', () => {
  const view = stepView(pump, play(pump, ['b', 'ab', 'c']), 's4');
  assert.equal(view.index, 3);
  assert.equal(view.total, 6);
  assert.deepEqual(view.after, { then: opt(pump, 's3', 'c').then });
  assert.deepEqual(view.ifLines, [pump.steps[3].if.traag]);
  assert.deepEqual(stepView(pump, play(pump, ['a', 'ab', 'a']), 's4').ifLines, []);
  const third = stepView(pump, play(pump, ['a', 'ab']));
  assert.equal(third.step.id, 's3');
  const shown = optionOrder(pump, play(pump, ['a', 'ab']), 's2').map((o) => o.id).filter((id) => 'ab'.includes(id));
  assert.deepEqual(third.after, { answers: shown.map((id) => ({ text: opt(pump, 's2', id).text, answer: opt(pump, 's2', id).answer })) });
  assert.equal(stepView(pump, startRun(pump, 1)).after, null);
  assert.equal(stepView(pump, startRun(pump, 1), 's4'), null, 'a later step cannot be looked at');
  const back = stepView(pump, play(pump, ['b', 'ab']), 's1');
  assert.deepEqual(back.picked, ['b']);
});

test('the same seed gives the same order, another seed can give another', () => {
  const ids = (run, s) => optionOrder(pump, run, s).map((o) => o.id).join('');
  for (const s of pump.steps) {
    assert.equal(ids(startRun(pump, 42), s.id), ids(readRun(pump, JSON.parse(JSON.stringify(startRun(pump, 42)))), s.id));
    assert.equal([...ids(startRun(pump, 42), s.id)].sort().join(''), s.options.map((o) => o.id).sort().join(''));
  }
  const seen = new Set();
  const first = {};
  for (let seed = 0; seed < 600; seed++) {
    const order = ids(startRun(pump, seed), 's1');
    seen.add(order);
    first[order[0]] = (first[order[0]] || 0) + 1;
  }
  assert.equal(seen.size, 24, 'every order of four options turns up');
  for (const n of Object.values(first)) assert.ok(n > 100 && n < 200, `first place is spread: ${JSON.stringify(first)}`);
  assert.equal(optionOrder(pump, startRun(pump, 1), 'nope').length, 0);
});

test('resume: a half-finished run survives storage as a small record', () => {
  const half = play(pump, ['a', 'ab', 'd'], 3000000000);
  const text = JSON.stringify(half);
  assert.equal(text, '{"s":3000000000,"v":1,"n":1,"p":"a.ab.d"}');
  const again = readRun(pump, JSON.parse(text));
  assert.deepEqual(again, half);
  assert.equal(currentStep(pump, again).id, 's4');
  const full = play(pump, ['a', 'ab', 'a', 'a', 'a', 'a'], 4294967295);
  assert.ok(JSON.stringify(full).length <= 60, JSON.stringify(full));
});

test('a damaged or tampered record is cleaned by shape', () => {
  const ok = { s: 1, v: 1, n: 1, p: 'a' };
  assert.deepEqual(cleanRun(ok), ok);
  const bads = [null, undefined, 5, 'x', [], {}, { s: 1, p: 'a' }, JSON.parse('{"__proto__":{"s":1,"v":1,"n":1,"p":""}}'), Object.create(ok),
    ...['x', -1, 1.5, 2 ** 32, null, NaN].map((x) => ({ ...ok, s: x })),
    ...['1', 0, -1, 1.5, 10000, Infinity, null].flatMap((x) => [{ ...ok, v: x }, { ...ok, n: x }]),
    ...[5, ['a'], 'A', '__proto__', 'a..b', 'a.', 'a'.repeat(100000), 'a.a.a.a.a.a.a', 'a\n'].map((x) => ({ ...ok, p: x }))];
  for (const bad of bads) {
    assert.equal(cleanRun(bad), null, String(JSON.stringify(bad)).slice(0, 60));
    assert.equal(readRun(pump, bad), null);
  }
  const dirty = JSON.parse('{"s":7,"v":1,"n":1,"p":"a","__proto__":{"polluted":1},"constructor":2,"extra":"<img>"}');
  const clean = cleanRun(dirty);
  assert.deepEqual(clean, { s: 7, v: 1, n: 1, p: 'a' });
  assert.deepEqual(Object.keys(clean), ['s', 'v', 'n', 'p']);
  assert.equal(clean.polluted, undefined);
  assert.equal({}.polluted, undefined);
  // A pick the case does not know cuts the run off there; what came before is kept.
  const read = (c, picks) => readRun(c, { ...ok, p: picks }).p;
  assert.equal(read(pump, 'a.ab.z.a'), 'a.ab');
  assert.equal(read(pump, 'a.a'), 'a', 'ask needs two');
  assert.equal(read(pump, 'a.aa'), 'a');
  assert.equal(read(pump, 'ab'), '');
  assert.equal(read(pump, 'a.ba'), 'a.ab');
  assert.equal(read(change, 'a.ab.a.a.a.a'), 'a.ab.a.a.a', 'no more picks than steps');
  // The core never trusts a run it is handed, either.
  assert.equal(isDone(pump, { ...ok, p: 'zzz' }), false);
  assert.equal(currentStep(pump, null).id, 's1');
});

test('a run of another version of the case is not read, played on or scored', () => {
  const run = play(pump, ['a', 'ab', 'a', 'a', 'a', 'a']);
  for (const v of [2, 7]) {
    const later = { ...pump, v };
    assert.equal(readRun(later, run), null);
    assert.notEqual(cleanRun(run), null, 'so the screen can tell a changed case from no run');
    assert.equal(choose(later, run, 's1', 'b'), run);
    assert.equal(scoreCase(later, run), null);
    assert.deepEqual(flagsOf(later, run), []);
  }
});

test('two devices: the merged half run is the same in any order, and a finished play never comes back', () => {
  const r = (p, more) => ({ s: 1, v: 1, n: 1, p, ...more });
  assert.deepEqual(mergeRuns(r('a.ab'), r('a'), 0), r('a.ab'), 'the same run, played on');
  assert.deepEqual(mergeRuns(r('a.ab', { s: 9 }), r('b.cd.a'), 0), r('b.cd.a'), 'two runs: the one further on');
  assert.deepEqual(mergeRuns(r('a.ab.a.a'), r('b', { v: 2 }), 0), r('b', { v: 2 }), 'a newer version of the case');
  assert.equal(mergeRuns(r('a.ab'), null, 1), null, 'finished on the other device');
  assert.deepEqual(mergeRuns(r('a.ab.a'), r('b', { n: 2 }), 1), r('b', { n: 2 }), 'a replay beats the stale first run');
  assert.equal(mergeRuns(r('a', { n: 9999 }), null, 0), null, 'a tampered count does not stay for ever');
  assert.equal(mergeRuns({ s: 'x' }, '__proto__', 0), null);
  const all = [null, r(''), r('a'), r('b'), r('a.ab', { s: 5 }), r('a.ab', { s: 6 }), r('c.de', { v: 2 }), r('a', { n: 2 }), { bad: 1 }];
  for (const plays of [0, 1]) for (const a of all) {
    assert.deepEqual(mergeRuns(a, a, plays), mergeRuns(a, null, plays));
    for (const b of all) {
      assert.deepEqual(mergeRuns(a, b, plays), mergeRuns(b, a, plays));
      for (const c of all) assert.deepEqual(mergeRuns(mergeRuns(a, b, plays), c, plays), mergeRuns(a, mergeRuns(b, c, plays), plays));
    }
  }
});

test('the step card says nothing about how good an option is', () => {
  for (const c of [pump, change]) {
    let run = startRun(c, 3);
    for (const s of c.steps) {
      const view = stepView(c, run);
      const text = JSON.stringify(view);
      assert.doesNotMatch(text, /"(?:tier|why|sets|debrief)":/);
      for (const o of s.options) for (const t of [o.why, o.then, o.answer].filter(Boolean)) assert.ok(!text.includes(JSON.stringify(t).slice(1, -1)), `${c.id} ${s.id}.${o.id}`);
      run = choose(c, run, s.id, s.options.slice(0, view.step.pick).map((o) => o.id));
    }
  }
});

// Every path through a case: play it with choose(), and check the end.
function walk(c) {
  const out = { paths: 0, bands: {}, endings: new Set(), lowered: 0 };
  const rec = (run, i, setSoFar, harmed) => {
    if (i === c.steps.length) {
      out.paths += 1;
      assert.ok(isDone(c, run));
      assert.deepEqual(readRun(c, run), run);
      const r = scoreCase(c, run);
      assert.ok(r.points >= 0 && r.points <= r.max && r.max === 3 * c.steps.length);
      assert.equal(r.harmed, harmed);
      if (harmed) assert.notEqual(r.band, 'strong', run.p);
      const harms = c.steps.reduce((n, step) => n + picksOf(c, run)[step.id].filter((id) => opt(c, step.id, id).tier === 'harm').length, 0);
      assert.equal(r.harms, harms, run.p);
      if (harms >= 2) {
        assert.equal(r.band, 'learning', run.p);
        if (r.points * 100 >= 65 * r.max - 1e-9) out.lowered += 1;
      }
      assert.equal(r.marks.length, c.steps.length);
      const e = endingOf(c, run);
      assert.ok(e.texts.length >= 1 && e.texts.length <= MAX_ENDINGS && e.texts.every((t) => t.trim()), run.p);
      const flagged = c.ending.variants.filter((v) => setSoFar.has(v.flag));
      assert.deepEqual(new Set(e.shown.map((v) => v.flag)), new Set(flagged.slice(0, MAX_ENDINGS).map((v) => v.flag)), run.p);
      assert.deepEqual(e.hidden.map((v) => v.flag), flagged.slice(MAX_ENDINGS).map((v) => v.flag), run.p);
      const months = e.shown.map((v) => c.ending.variants.find((x) => x.flag === v.flag).month);
      assert.deepEqual(months, [...months].sort((a, b) => a - b), run.p);
      if (!flagged.length) assert.deepEqual(e.texts, [c.ending.default]);
      for (const h of e.hidden) assert.ok(picksOf(c, run)[h.stepId].some((id) => opt(c, h.stepId, id).sets.includes(h.flag)));
      out.bands[r.band] = (out.bands[r.band] || 0) + 1;
      out.endings.add(e.shown.map((v) => v.flag).join('+') || 'default');
      return;
    }
    const s = c.steps[i];
    const view = stepView(c, run);
    assert.equal(view.step.id, s.id);
    // No text variant refers to something that did not happen: its flag was set by an earlier pick.
    const lines = Object.entries(s.if || {}).filter(([f]) => setSoFar.has(f)).map(([, t]) => t);
    assert.deepEqual(view.ifLines, lines, run.p);
    for (const picked of picksFor(s)) {
      const next = choose(c, run, s.id, picked);
      assert.notEqual(next, run);
      const chosen = picked.map((id) => opt(c, s.id, id));
      for (const o of chosen) for (const [f, t] of Object.entries(o.if || {})) {
        assert.equal(dossierOf(c, next).find((d) => d.stepId === s.id && d.optionId === o.id).extra.includes(t), setSoFar.has(f), next.p);
      }
      rec(next, i + 1, new Set([...setSoFar, ...chosen.flatMap((o) => o.sets || [])]), harmed || chosen.some((o) => o.tier === 'harm'));
    }
  };
  rec(startRun(c, 1), 0, new Set(), false);
  return out;
}

const PATHS = {
  'eng.case.pomphuis': 10240, 'eng.case.ovenlager': 1920, 'eng.case.lasstroom': 2560, 'eng.case.aansluiting': 2560,
  'eng.case.modem': 2560, 'eng.case.proefje': 1440, 'pm.case.omstellen': 2560, 'pm.case.golive': 1920,
  'pm.case.overdracht': 1920, 'pm.case.wiezei': 2560, 'pm.case.aanvoerder': 2560,
};
// Two cases are kinder to random picking than the rule below (a step with three options, or a step without a harmful
// one and two good ones). Accepted as reviewed; the counts are held, so that they do not get easier unseen.
const KINDER = { 'eng.case.proefje': { strong: 52, defensible: 497 }, 'pm.case.overdracht': { strong: 64, defensible: 751 } };
for (const meta of CASES) for (const lang of ['nl', 'en']) test(`every path through ${meta.id} (${lang}) ends well`, async () => {
  const out = walk(await loadCase(meta.id, lang));
  assert.equal(out.paths, PATHS[meta.id]);
  // The ruling about two harmful choices moves only a handful of paths (18 of the pump case's 10,240).
  if (meta.id === 'eng.case.pomphuis') assert.equal(out.lowered, 18);
  else assert.ok(out.lowered < out.paths / 500, `${meta.id}: ${out.lowered}`);
  const { strong, defensible, learning } = out.bands;
  assert.ok(strong && defensible && learning, JSON.stringify(out.bands));
  assert.ok(out.endings.has('default'));
  if (KINDER[meta.id]) { assert.deepEqual({ strong, defensible }, KINDER[meta.id]); return; }
  // Picking at random must not usually look good: at most 3 in 100 strong, at most 1 in 3 better than "learning".
  assert.ok(strong < 0.03 * out.paths, JSON.stringify(out.bands));
  assert.ok(strong + defensible < out.paths / 3, JSON.stringify(out.bands));
});

test('the review names every option, the pick, the debrief and the hidden endings under their step', () => {
  const run = play(pump, ['b', 'de', 'b', 'b', 'c', 'b']);
  const r = reviewOf(pump, run);
  assert.equal(r.result.band, 'learning');
  assert.deepEqual(r.ending.shown.map((v) => v.flag), ['zwijg', 'oring']);
  assert.deepEqual(r.ending.hidden.map((v) => `${v.stepId}:${v.flag}`), ['s1:herkeur', 's6:geschrapt']);
  assert.equal(r.steps.length, 6);
  assert.deepEqual(r.steps[0].hiddenEndings, [pump.ending.variants.find((v) => v.flag === 'herkeur').text]);
  assert.deepEqual(r.steps[1].hiddenEndings, []);
  assert.equal(r.steps[0].debrief, pump.debrief.steps.s1);
  assert.equal(r.steps[0].mark, 'harm');
  assert.deepEqual(r.steps[0].options.map((o) => o.id), optionOrder(pump, run, 's1').map((o) => o.id));
  assert.deepEqual(r.steps[0].options.filter((o) => o.picked).map((o) => [o.id, o.tier]), [['b', 'harm']]);
  assert.ok(r.steps.every((s) => s.options.every((o) => o.text && o.why && o.tier && (o.then || o.answer))));
  assert.equal(r.split, pump.debrief.split);
  assert.equal(r.unknowable, pump.debrief.unknowable);
  assert.equal(r.work, pump.debrief.work);
  assert.deepEqual(r.people.map((p) => p.name), pump.cast.map((p) => p.name));
  assert.equal(r.people[0].text, pump.debrief.people.ruud);
  assert.equal(reviewOf(pump, startRun(pump, 1)), null);
});

test('a takeaway link is open only for a lesson he has opened', () => {
  const t = takeawayLinks(pump, (id) => id === 'eng.quality.nonconform');
  assert.equal(t.length, 3);
  assert.deepEqual(t[0].links, [
    { lesson: 'eng.quality.nonconform', module: 'eng.quality', open: true },
    { lesson: 'eng.improve.8d', module: 'eng.improve', open: false },
  ]);
});

test('a case opens when every lesson of its anchor module is passed', () => {
  const meta = CASES[0];
  const mod = MODULES.find((m) => m.id === meta.anchor);
  const state = (ids) => ({ courses: { eng: { lessons: Object.fromEntries(ids.map((id) => [id, { passed: true }])) } } });
  assert.equal(caseOpen({}, meta, mod), false);
  assert.equal(caseOpen(state(mod.lessons.slice(1)), meta, mod), false);
  assert.equal(caseOpen(state(mod.lessons), meta, mod), true);
  assert.equal(caseOpen(state([]), meta, { ...mod, lessons: [] }), false);
  assert.equal(caseOpen(state(mod.lessons), meta, undefined), false);
  // "I know this already" counts as finished; an undone mark does not.
  const known = (rec) => ({ courses: { eng: { lessons: Object.fromEntries(mod.lessons.map((id) => [id, rec])) } } });
  assert.equal(caseOpen(known({ known: 5 }), meta, mod), true);
  assert.equal(caseOpen(known({ known: 5, unknown: 6 }), meta, mod), false);
});

test('XP: 30 for the first play, 10 more when strong, none for a replay', () => {
  assert.equal(caseXp({ band: 'strong' }, true), 40);
  assert.equal(caseXp({ band: 'defensible' }, true), 30);
  assert.equal(caseXp({ band: 'strong' }, false), 0);
  assert.equal(caseXp(null, true), 0);
});

test('the case list loads each case in both languages and nothing else', async () => {
  for (const meta of CASES) for (const lang of ['nl', 'en']) assert.equal((await loadCase(meta.id, lang)).title, meta.title[lang]);
  await assert.rejects(() => loadCase('__proto__', 'nl'));
  await assert.rejects(() => loadCase('../courses/index', 'nl'));
});

// Loaded on demand only: the case files, the core of the cases and the screen are not in the first screen. Storage
// and sync use the small record module; the list of cases (titles only) may be read by the home block too.
test('only the case screen imports the core of the hard cases, and only on demand', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const src = new URL('../src/', import.meta.url);
  const statics = (code) => [...code.matchAll(/^\s*(?:import|export)\b(?!\s*\()[^;]*?['"]([^'"]+)['"]/gm)].map((m) => m[1]);
  const mayCore = new Set(['ui/casescreen.js', 'core/caseplay.js']);
  const mayList = new Set(['ui/casescreen.js', 'ui/caseblock.js', 'core/caserecord.js']);
  // The loader reaches the screen with import(), when a case is opened.
  assert.match(readFileSync(new URL('ui/caseloader.js', src), 'utf8'), /import\(`\.\/casescreen\.js/);
  for (const f of readdirSync(src, { recursive: true }).map((x) => x.replaceAll('\\', '/')).filter((x) => x.endsWith('.js'))) {
    if (f.startsWith('content/cases/') || f === 'core/cases.js' || f === 'content/courses/validatecases.js') continue;
    const code = readFileSync(new URL(f, src), 'utf8');
    for (const spec of statics(code)) {
      if (/(?:^|\/)cases\.js$/.test(spec)) assert.ok(mayCore.has(f), `${f} imports ${spec}`);
      if (/caseplay\.js$/.test(spec)) assert.equal(f, 'ui/casescreen.js');
      if (/casescreen\.js$/.test(spec)) assert.fail(`${f} imports the screen at start-up`);
      if (/content\/cases\/|\.\.\/cases\//.test(spec)) assert.ok(mayList.has(f) && spec.endsWith('index.js'), `${f} imports ${spec}`);
    }
  }
});
