// Learning text holds lists as lines that start with "• " after a single line break. Those lines render as a real
// <ul>, not as one running paragraph with dots in it. Text without such lines renders as it did.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { listRuns, linkTerms, paragraphs } from '../src/core/course.js';
import { splitBlock } from '../src/core/reel.js';
import { MODULES, loadModule, loadBank } from '../src/content/courses/index.js';
import { translator } from '../src/i18n.js';
import { defaultState } from '../src/core/storage.js';

installFakeDom();
const { prose, whyBlock, helpBlock } = await import('../src/ui/lesson.js');
const { renderSituation } = await import('../src/ui/situation.js');

const t = translator('en');
const TEXT = 'Pick the summary:\n• Normal? The median.\n• Promise? The share on time.\nThat is all.';
const tags = (el) => el.children.length ? [...el.children].map((c) => c.tagName) : [];
const items = (el) => [...el.querySelectorAll('li')].map((li) => li.textContent);

test('lists: without a "• " line the segments come back as they were', () => {
  const segs = [{ text: 'One • two\nthree. ' }, { text: 'median', term: 'median', def: 'x' }];
  const runs = listRuns(segs);
  assert.equal(runs.length, 1);
  assert.equal(runs[0].list, false);
  assert.equal(runs[0].segs, segs);
});

test('lists: lines with "• " are items; what stands before and after stays a paragraph', () => {
  const runs = listRuns([{ text: TEXT }]);
  assert.deepEqual(runs.map((r) => r.list), [false, true, false]);
  assert.deepEqual(runs[1].items.map((s) => s.map((x) => x.text).join('')), ['Normal? The median.', 'Promise? The share on time.']);
});

test('lists: the teach text renders a <ul> with <li>, no dots left, and no innerHTML', () => {
  const el = prose('teach-text', TEXT);
  assert.deepEqual(tags(el), ['P', 'P', 'UL', 'P', 'P', 'P']); // each block has its (hidden) definition line
  assert.deepEqual(items(el), ['Normal? The median.', 'Promise? The share on time.']);
  assert.equal(el.querySelector('ul').className, 'text-list');
  assert.ok(!el.textContent.includes('•'));
  assert.equal(el.querySelector('ul').innerHTML, '');
});

test('lists: a term in an item is tappable, linked once per paragraph, and explained under the list', () => {
  const terms = [{ term: 'median', def: 'The middle value.', en: null }, { term: 'share', def: 'Part of the whole.' }];
  const el = prose('teach-text', 'Lead:\n• The median here.\n• The median and the share.', terms);
  const buttons = [...el.querySelectorAll('.term')];
  assert.deepEqual(buttons.map((b) => b.textContent), ['median', 'share']);
  assert.ok(buttons.every((b) => b.closest('li')));
  buttons[1].onclick();
  const kids = [...el.children];
  const def = kids[kids.indexOf(el.querySelector('ul')) + 1];
  assert.equal(def.hidden, false);
  assert.match(def.textContent, /Part of the whole/);
  assert.equal(buttons[1].getAttribute('aria-expanded'), 'true');
});

test('lists: the why, the simpler text and the situation scene show the same list', async () => {
  const part = { id: 'p', teach: ['A block.'], why: [TEXT], whyMore: [TEXT], simpler: [TEXT] };
  assert.equal(items(whyBlock(t, part, 0)).length, 4);
  const app = { t, lang: 'en', state: defaultState(), setState() {} };
  assert.equal(items(helpBlock(app, { id: 'x.y.z' }, part, 0)).length, 2);
  const lesson = { id: 'l', title: 'T', situation: { scene: TEXT, ask: 'What?', rubric: [], model: 'm' } };
  const root = document.createElement('div');
  const cleanup = renderSituation({ ...app, navSeq: 1, openModule: async () => ({ lessons: [lesson] }) }, { subject: 'perf', moduleId: 'perf.data', lessonId: 'l' }, root);
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(items(root.querySelector('.sit-scene')).length, 2);
  cleanup();
});

// The screens that render lists: the teach text, the why, the simpler text, the example and the situation scene.
const LISTED = /\.(teach|why|whyMore|simpler)\.\d+$|\.example\.(text|reveal)$|\.situation\.scene$/;
const strings = (o, at, out) => {
  if (typeof o === 'string') out.push([at, o]);
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) strings(v, `${at}.${k}`, out);
  return out;
};

test('lists: no live text has "• " lines where the screen would run them together, and every list renders whole', async () => {
  let lists = 0;
  for (const meta of MODULES.filter((m) => !m.coming)) {
    for (const lang of ['nl', 'en']) {
      const mod = await loadModule(meta.subject, meta.id, lang);
      const bank = await loadBank(meta.id, lang);
      for (const [at, text] of strings({ lessons: mod.lessons, bank }, `${meta.id}.${lang}`, [])) {
        if (!/^• /m.test(text)) continue;
        assert.match(at, LISTED, `${at}: a list here is shown as one paragraph; render it with paraNodes (ui/lesson.js)`);
        lists += 1;
        const el = prose('teach-text', text);
        assert.equal(items(el).length, text.match(/^• /gm).length, at);
        const words = (s) => s.match(/[\p{L}\p{N}]+/gu) || [];
        assert.deepEqual(words([...el.children].map((c) => (c.tagName === 'UL' ? items(c).join(' ') : c.textContent)).join(' ')), words(text), at);
      }
    }
  }
  // after a rollback of R1 (plan 3.3) perf.data is coming again and no live module has a list
  if (!MODULES.find((m) => m.id === 'perf.data').coming) assert.ok(lists >= 6, `perf.data has its lists (${lists})`);
});

test('lists: the reel never cuts a long block inside a list item', () => {
  const item = `• ${'woord '.repeat(25)}einde. ${'meer '.repeat(5)}hier.`;
  const long = `Kop van de lijst:\n${[item, item, item, item].join('\n')}`;
  assert.deepEqual(splitBlock(long), [long]);
  const two = `${'een '.repeat(60)}zin. ${'twee '.repeat(10)}zin.\n• ${'drie '.repeat(40)}punt. Nog een.`;
  for (const piece of splitBlock(two)) assert.ok(!/^drie|^Nog/.test(piece), piece);
});

test('lists: the list is styled from the tokens', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /\.text-list\s*\{[^}]*padding-left:\s*var\(--space-/);
});

test('lists: a single line break without "• " (steps, checks, rows of a file) is a line break on the screen', () => {
  const css = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /\.teach-text p\s*\{[^}]*white-space:\s*pre-line/);
});

test('lists: the paragraphs and terms of a text without a list are the same as before', () => {
  const el = prose('teach-text', 'One.\n\nTwo\nthree.');
  assert.deepEqual(tags(el), ['P', 'P', 'P', 'P']);
  assert.equal([...el.children][2].textContent, 'Two\nthree.');
  assert.equal(paragraphs('a\n• b').length, 1);
  assert.equal(linkTerms('a\n• b', []).length, 1);
});

test('terms: a definition without an English word does not print "null"', () => {
  const el = prose('teach-text', 'The median.', [{ term: 'median', def: 'The middle value.' }]);
  el.querySelector('.term').onclick();
  assert.equal(el.querySelector('.term-def').textContent, 'median: The middle value.');
});

test('a term keeps the mark that follows it: "?" never stands alone on the next line', () => {
  const terms = [{ term: 'actual', def: 'What happened.', en: null }];
  const el = prose('teach-text', 'And the actual? Then on.', terms);
  assert.equal(el.querySelector('p').textContent, 'And the actual? Then on.');
  const glue = el.querySelector('.term-mark');
  assert.equal(glue.textContent, 'actual?');
  assert.equal(glue.querySelector('.term').textContent, 'actual');
  assert.equal(prose('teach-text', 'The actual here.', terms).querySelector('.term-mark'), null);
  assert.match(fs.readFileSync('styles.css', 'utf8'), /\.term-mark \{ white-space: nowrap; \}/);
});
