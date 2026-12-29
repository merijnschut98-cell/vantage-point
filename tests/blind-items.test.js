// The blind gate for practice tests (bank strength, 24 December 2026): the reader sees no key and no hint.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { sheet, score, renderSheet, renderScore, findBank } from '../scripts/blind-items.mjs';

const src = (lesson) => ({ lesson, quote: 'SECRETQUOTE' });
const ITEMS = [
  { id: 'b1', topic: 'TOPICNAME', level: 1, source: src('m.l'), q: 'Plain?', options: ['one', 'two', 'three', 'four'], answer: 'two', why: 'SECRETWHY' },
  { id: 'b2', topic: 'TOPICNAME', level: 2, source: src('m.l'), kind: 'best', q: 'Best?', options: ['red', 'blue', 'green', 'white'], answer: 'red', close: 'blue', why: 'SECRETWHY', lintOk: 'SECRETLINT' },
  { id: 'b3', topic: 'TOPICNAME', level: 3, source: src('m.l'), kind: 'all', q: 'All?', options: ['k', 'l', 'm', 'n', 'o'], answers: ['k', 'm'], why: 'SECRETWHY' },
  { id: 'b4', topic: 'TOPICNAME', level: 4, source: src('m.l'), kind: 'match', q: 'Match?', pairs: [['p1', 'r1'], ['p2', 'r2'], ['p3', 'r3']], why: 'SECRETWHY' },
  { id: 'b5', topic: 'TOPICNAME', level: 4, source: src('m.l'), kind: 'order', q: 'Order?', items: ['first', 'second', 'third', 'fourth'], why: 'SECRETWHY' },
  { id: 'b6', topic: 'TOPICNAME', level: 2, source: src('m.l'), kind: 'gap', q: 'Gap?', text: 'The ___ word.', accept: ['magic'], choices: ['magic', 'other'], why: 'SECRETWHY' },
  { id: 'b7', topic: 'TOPICNAME', level: 2, source: src('m.l'), kind: 'gap', q: 'Typed?', text: 'Say ___.', accept: ['HIDDENWORD'], why: 'SECRETWHY' },
  { id: 'b8', topic: 'TOPICNAME', level: 1, source: src('m.l'), kind: 'num', q: 'How many?', number: 98765, tolerance: 0, unit: 'days', why: 'SECRETWHY' },
];
const right = (key) => Object.fromEntries(Object.entries(key.items).map(([id, k]) => [id, { answer: k.key, reason: 'K' }]));

test('the sheet shows stem and options, and nothing that helps', () => {
  const { shown, key } = sheet({ items: ITEMS }, { module: 'm', lang: 'en' });
  const text = renderSheet(shown, { module: 'm', lang: 'en' });
  for (const s of ['Plain?', 'three', 'white', 'p2', 'r3', 'fourth', 'magic', 'The ___ word.', 'days']) assert.ok(text.includes(s), s);
  for (const s of ['SECRET', 'HIDDENWORD', '98765', 'TOPICNAME', 'm.l', 'close', 'level']) assert.ok(!text.includes(s), s);
  assert.equal(Object.keys(key.items).length, 8);
  assert.deepEqual(sheet({ items: ITEMS }, { module: 'm', lang: 'en' }), { shown, key }, 'the same sheet every time');
});

test('the options are shuffled over a bank', () => {
  const many = Array.from({ length: 40 }, (_, i) => ({ ...ITEMS[0], id: `b${i + 1}` }));
  const { key } = sheet({ items: many }, { module: 'm' });
  const count = {};
  for (const k of Object.values(key.items)) count[k.key] = (count[k.key] || 0) + 1;
  assert.ok(Object.keys(count).length === 4 && Math.max(...Object.values(count)) < 20, JSON.stringify(count));
});

test('perLevel takes the same number from every level', () => {
  const { shown } = sheet({ items: ITEMS }, { module: 'm', perLevel: 1 });
  assert.deepEqual(shown.map((x) => ITEMS.find((i) => i.id === x.id).level).sort(), [1, 2, 3, 4]);
});

test('a score per level and per reason', () => {
  const { key } = sheet({ items: ITEMS }, { module: 'm' });
  const answers = right(key);
  assert.equal(score(key, answers).right, 8);
  answers.b2 = { answer: key.items.b2.key === 'A' ? 'B' : 'A', reason: 'G' };
  answers.b3 = { answer: [...key.items.b3.key].reverse().join(', ').toLowerCase(), reason: 'c' }; // order and case do not matter
  answers.b1 = { ...answers.b1, reason: 'T' };
  delete answers.b4;
  const r = score(key, answers);
  assert.equal(r.right, 6);
  assert.deepEqual(r.levels[1], { total: 2, right: 2, C: 0, T: 1, K: 1, G: 0 });
  assert.deepEqual(r.levels[4], { total: 2, right: 1, C: 0, T: 0, K: 1, G: 0 });
  assert.deepEqual(r.reasons.G, { total: 1, right: 0 });
  assert.deepEqual(r.wrong, ['b2', 'b4']);
  assert.deepEqual(r.missing, ['b4']);
  assert.deepEqual(r.sendBack, ['b1', 'b3']);
  assert.match(renderScore(r), /6 of 8 right/);
});

test('order and match answers count only in the right order; a typed gap ignores case', () => {
  const { key } = sheet({ items: ITEMS }, { module: 'm' });
  const answers = right(key);
  answers.b5 = { answer: [...key.items.b5.key].reverse().join(''), reason: 'G' };
  answers.b7 = { answer: 'hiddenword', reason: 'K' };
  assert.deepEqual(score(key, answers).wrong, ['b5']);
});

test('a wrong answers file is refused', () => {
  const { key } = sheet({ items: ITEMS }, { module: 'm' });
  assert.throws(() => score(key, { b99: { answer: 'A', reason: 'C' } }), /b99/);
  assert.throws(() => score(key, { b1: { answer: 'A', reason: 'X' } }), /reason/);
  assert.throws(() => score(key, { b1: 'A' }), /reason/);
});

test('a live bank, a draft and a file are found; anything else is refused', () => {
  assert.match(findBank('pm.negotiate', 'nl'), /src\/content\/courses\/banks\/pm\.negotiate\.nl\.js$/);
  assert.match(findBank('perf.behaviour', 'en', { draft: true }), /drafts\/perf\.behaviour\/bank\.en\.js$/);
  assert.match(findBank('src/content/courses/banks/pm.negotiate.en.js', 'nl'), /pm\.negotiate\.en\.js$/);
  assert.throws(() => findBank('pm.nothing', 'nl'), /no bank/);
});

test('the command line: the key goes to a file and is not printed, then scores', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'blind-'));
  try {
    const run = (...a) => execFileSync('node', ['scripts/blind-items.mjs', ...a, '--out', dir], { encoding: 'utf8' });
    const text = run('pm.negotiate', '--lang', 'nl');
    const file = path.join(dir, 'pm.negotiate.nl.key.json');
    const key = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.equal(Object.keys(key.items).length, 40);
    assert.ok(text.includes('## b7'));
    assert.ok(!/why|close|"key"/.test(text));
    const answers = path.join(dir, 'answers.json');
    fs.writeFileSync(answers, JSON.stringify(right(key)));
    assert.match(run('pm.negotiate', '--lang', 'nl', '--score', answers), /40 of 40 right/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
