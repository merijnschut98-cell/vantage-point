// Hard cases, the pure core (design 2026-12-18, 9.2 and 9.5; rulings of 23 December).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  startRun, choose, cleanRun, readRun, picksOf, currentStep, isDone, flagsOf, optionOrder, stepView,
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
const play = (c, picks, seed = 1) => c.steps.reduce((run, s, i) => (picks[i] ? choose(c, run, s.id, picks[i].split('')) : run), startRun(seed));
const opt = (c, stepId, id) => c.steps.find((s) => s.id === stepId).options.find((o) => o.id === id);

// A small case to test one rule at a time.
const mini = () => ({
  id: 'x.case.mini',
  steps: [
    { id: 's1', kind: 'choose', options: [{ id: 'a', tier: 'best', then: 't', sets: [] }, { id: 'b', tier: 'harm', then: 't', sets: ['f1', 'f2', 'f3'] }] },
    ...['s2', 's3', 's4'].map((id) => ({ id, kind: 'choose', options: [{ id: 'a', tier: 'best', then: 't' }, { id: 'b', tier: 'ok', then: 't' }] })),
    { id: 's5', kind: 'ask', pick: 2, options: [{ id: 'a', tier: 'best', answer: 'A', if: { f1: 'extra' } }, { id: 'b', tier: 'risky', answer: 'B' }, { id: 'c', tier: 'ok', answer: 'C' }] },
  ],
  ending: { variants: [{ flag: 'f1', text: 'one' }, { flag: 'f2', text: 'two' }, { flag: 'f3', text: 'three' }], default: 'fine' },
});

test('a new run is a seed and no picks', () => {
  assert.deepEqual(startRun(5), { s: 5, p: '' });
  assert.deepEqual(startRun(-1), { s: 4294967295, p: '' });
  assert.deepEqual(startRun(NaN), { s: 0, p: '' });
});

test('choose appends one step at a time and ignores what does not fit', () => {
  const c = mini();
  let run = startRun(1);
  assert.equal(currentStep(c, run).id, 's1');
  assert.equal(choose(c, run, 's2', 'a'), run, 'not the current step');
  assert.equal(choose(c, run, 's1', 'z'), run, 'unknown option');
  assert.equal(choose(c, run, 's1', ['a', 'b']), run, 'choose takes one');
  assert.equal(choose(c, run, 's1', []), run);
  assert.equal(choose(c, run, 's1', null), run);
  run = choose(c, run, 's1', 'a');
  assert.deepEqual(run, { s: 1, p: 'a' });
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
  const c2 = mini();
  assert.equal(scoreCase(c2, play(c2, ['a', 'a', 'a', 'a', 'ab'])).percent, 93);
  assert.equal(scoreCase(c2, play(c2, ['b', 'a', 'a', 'a', 'ac'])).harmed, true);
  assert.equal(scoreCase(c2, play(c2, ['a'])), null, 'no result before the end');
});

test('flags come from the picks, and only from earlier steps for a step', () => {
  const c = mini();
  assert.deepEqual(flagsOf(c, startRun(1)), []);
  const run = play(c, ['b']);
  assert.deepEqual(flagsOf(c, run), ['f1', 'f2', 'f3']);
  assert.deepEqual(flagsOf(c, run, 's1'), []);
});

test('endings: default, at most two in file order, the rest named with the step that caused it', () => {
  const c = mini();
  const good = endingOf(c, play(c, ['a', 'a', 'a', 'a', 'ab']));
  assert.deepEqual(good, { shown: [], hidden: [], texts: ['fine'], lastThen: null, lastAnswers: ['A', 'B'] });
  const bad = endingOf(c, play(c, ['b', 'a', 'a', 'a', 'ab']));
  assert.equal(MAX_ENDINGS, 2);
  assert.deepEqual(bad.texts, ['one', 'two']);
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
  assert.deepEqual(third.after, { answers: [opt(pump, 's2', 'a').answer, opt(pump, 's2', 'b').answer] });
  assert.equal(stepView(pump, startRun(1)).after, null);
  assert.equal(stepView(pump, startRun(1), 's4'), null, 'a later step cannot be looked at');
  const back = stepView(pump, play(pump, ['b', 'ab']), 's1');
  assert.deepEqual(back.picked, ['b']);
});

test('the same seed gives the same order, another seed can give another', () => {
  const ids = (run, s) => optionOrder(pump, run, s).map((o) => o.id).join('');
  for (const s of pump.steps) {
    assert.equal(ids(startRun(42), s.id), ids(readRun(pump, JSON.parse(JSON.stringify(startRun(42)))), s.id));
    assert.equal([...ids(startRun(42), s.id)].sort().join(''), s.options.map((o) => o.id).sort().join(''));
  }
  const seen = new Set();
  const first = {};
  for (let seed = 0; seed < 600; seed++) {
    const order = ids(startRun(seed), 's1');
    seen.add(order);
    first[order[0]] = (first[order[0]] || 0) + 1;
  }
  assert.equal(seen.size, 24, 'every order of four options turns up');
  for (const n of Object.values(first)) assert.ok(n > 100 && n < 200, `first place is spread: ${JSON.stringify(first)}`);
  assert.equal(optionOrder(pump, startRun(1), 'nope').length, 0);
});

test('resume: a half-finished run survives storage as a small record', () => {
  const half = play(pump, ['a', 'ab', 'd'], 3000000000);
  const text = JSON.stringify(half);
  assert.equal(text, '{"s":3000000000,"p":"a.ab.d"}');
  const again = readRun(pump, JSON.parse(text));
  assert.deepEqual(again, half);
  assert.equal(currentStep(pump, again).id, 's4');
  const full = play(pump, ['a', 'ab', 'a', 'a', 'a', 'a'], 4294967295);
  assert.ok(JSON.stringify(full).length <= 40, JSON.stringify(full));
});

test('a damaged or tampered record is cleaned by shape', () => {
  for (const bad of [null, undefined, 5, 'x', [], {}, { s: 'x', p: 'a' }, { s: -1, p: '' }, { s: 1.5, p: '' }, { s: 2 ** 32, p: '' }, { s: 1 }, { s: 1, p: 5 }, { s: 1, p: ['a'] }, { s: 1, p: 'A' }, { s: 1, p: '__proto__' }, { s: 1, p: 'a..b' }, { s: 1, p: 'a'.repeat(100000) }, JSON.parse('{"__proto__":{"s":1,"p":""}}'), Object.create({ s: 1, p: '' })]) {
    assert.equal(cleanRun(bad), null, String(JSON.stringify(bad)).slice(0, 60));
    assert.equal(readRun(pump, bad), null);
  }
  const dirty = JSON.parse('{"s":7,"p":"a","__proto__":{"polluted":1},"constructor":2,"extra":"<img>"}');
  const clean = cleanRun(dirty);
  assert.deepEqual(clean, { s: 7, p: 'a' });
  assert.deepEqual(Object.keys(clean), ['s', 'p']);
  assert.equal(clean.polluted, undefined);
  assert.equal({}.polluted, undefined);
  // A pick the case does not know cuts the run off there; what came before is kept.
  assert.deepEqual(readRun(pump, { s: 1, p: 'a.ab.z.a' }), { s: 1, p: 'a.ab' });
  assert.deepEqual(readRun(pump, { s: 1, p: 'a.a' }), { s: 1, p: 'a' }, 'ask needs two');
  assert.deepEqual(readRun(pump, { s: 1, p: 'a.aa' }), { s: 1, p: 'a' });
  assert.deepEqual(readRun(pump, { s: 1, p: 'ab' }), { s: 1, p: '' });
  assert.deepEqual(readRun(pump, { s: 1, p: 'a.ba' }), { s: 1, p: 'a.ab' });
  assert.deepEqual(readRun(change, { s: 1, p: 'a.ab.a.a.a.a' }), { s: 1, p: 'a.ab.a.a.a' }, 'no more picks than steps');
  // The core never trusts a run it is handed, either.
  assert.equal(isDone(pump, { s: 1, p: 'zzz' }), false);
  assert.equal(currentStep(pump, null).id, 's1');
});

// Every path through a case: play it with choose(), and check the end.
function walk(c) {
  const out = { paths: 0, bands: {}, endings: new Set() };
  const rec = (run, i, setSoFar, harmed) => {
    if (i === c.steps.length) {
      out.paths += 1;
      assert.ok(isDone(c, run));
      assert.deepEqual(readRun(c, run), run);
      const r = scoreCase(c, run);
      assert.ok(r.points >= 0 && r.points <= r.max && r.max === 3 * c.steps.length);
      assert.equal(r.harmed, harmed);
      if (harmed) assert.notEqual(r.band, 'strong', run.p);
      assert.equal(r.marks.length, c.steps.length);
      const e = endingOf(c, run);
      assert.ok(e.texts.length >= 1 && e.texts.length <= MAX_ENDINGS && e.texts.every((t) => t.trim()), run.p);
      const flagged = c.ending.variants.filter((v) => setSoFar.has(v.flag));
      assert.deepEqual([...e.shown, ...e.hidden].map((v) => v.flag), flagged.map((v) => v.flag), run.p);
      if (!flagged.length) assert.deepEqual(e.texts, [c.ending.default]);
      for (const h of e.hidden) assert.ok(picksOf(c, run)[h.stepId].some((id) => opt(c, h.stepId, id).sets.includes(h.flag)));
      out.bands[r.band] = (out.bands[r.band] || 0) + 1;
      out.endings.add(e.shown.map((v) => v.flag).join('+') || 'default');
      return;
    }
    const s = c.steps[i];
    const view = stepView(c, run);
    assert.equal(view.step, s);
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
  rec(startRun(1), 0, new Set(), false);
  return out;
}

test('every path through the pump case ends well', () => {
  const out = walk(pump);
  assert.equal(out.paths, 10240);
  assert.ok(out.bands.strong && out.bands.defensible && out.bands.learning, JSON.stringify(out.bands));
  assert.ok(out.endings.has('default'));
});

test('every path through the changeover case ends well', () => {
  const out = walk(change);
  assert.equal(out.paths, 2560);
  assert.ok(out.bands.strong && out.bands.defensible && out.bands.learning, JSON.stringify(out.bands));
  assert.ok(out.endings.has('default'));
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
  assert.equal(reviewOf(pump, startRun(1)), null);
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
});

test('XP: 30 for the first play, 10 more when strong, none for a replay', () => {
  assert.equal(caseXp({ band: 'strong' }, true), 40);
  assert.equal(caseXp({ band: 'defensible' }, true), 30);
  assert.equal(caseXp({ band: 'strong' }, false), 0);
  assert.equal(caseXp(null, true), 0);
});

test('the case list loads each case in both languages and nothing else', async () => {
  assert.deepEqual(CASES.map((c) => c.id), ['eng.case.pomphuis', 'pm.case.omstellen']);
  for (const meta of CASES) for (const lang of ['nl', 'en']) assert.equal((await loadCase(meta.id, lang)).title, meta.title[lang]);
  await assert.rejects(() => loadCase('__proto__', 'nl'));
  await assert.rejects(() => loadCase('../courses/index', 'nl'));
});

// Loaded on demand only: no screen and no start-up module may import the core or the cases yet.
test('nothing in the app imports the hard cases', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const src = new URL('../src/', import.meta.url);
  for (const f of readdirSync(src, { recursive: true }).map((x) => x.replaceAll('\\', '/')).filter((x) => x.endsWith('.js'))) {
    if (f.startsWith('content/cases/') || f === 'core/cases.js' || f === 'content/courses/validatecases.js') continue;
    const code = readFileSync(new URL(f, src), 'utf8');
    assert.doesNotMatch(code, /^\s*(?:import|export)\b(?!\s*\()[^;]*?['"][^'"]*(?:core\/|\.\/)cases(?:\/index)?\.js['"]/m, f);
    assert.doesNotMatch(code, /content\/cases\/|\.\.\/cases\//, f);
  }
});
