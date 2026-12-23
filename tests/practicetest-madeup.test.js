// The start screen of a practice test says once that the cases are made up (perf wiring, F8, R-10).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultState } from '../src/core/storage.js';
import { installFakeDom } from './fixtures/fakedom.js';
import { translator } from '../src/i18n.js';
import { MODULES, BANKS, topicsOf } from '../src/content/courses/index.js';
import { topicTestId, levelTestId, finalTestId } from '../src/core/testrules.js';

installFakeDom();
const { renderTest } = await import('../src/ui/practicetest.js');

const META = MODULES.find((m) => m.id === 'pm.plan');
const LINES = {
  nl: 'De situaties in de toets zijn verzonnen, ook de bedrijven, mensen en cijfers daarin.',
  en: 'The situations in the test are made up, and so are the companies, people and numbers in them.',
};

function open(lang, testId) {
  const lessons = Object.fromEntries(META.lessons.map((id) => [id, { passed: 1 }]));
  const base = defaultState();
  const app = {
    t: translator(lang), lang, navSeq: 1, today: () => '2026-12-23', go() {}, setSubject() {}, setState(s) { this.state = s; },
    state: { ...base, courses: { ...base.courses, pm: { ...base.courses.pm, lessons } } },
    openModule: async () => ({ lessons: [] }), loadBank: async () => ({ items: [] }),
  };
  const root = document.createElement('div');
  renderTest(app, { subject: 'pm', moduleId: 'pm.plan', testId, from: 'module' }, root);
  return root;
}
const count = (root, line) => [...root.querySelectorAll('.test-intro p')].filter((p) => p.textContent === line).length;

test('the start screen of a topic, a level and the final test holds the made-up line once', () => {
  const ids = [topicTestId(META.id, topicsOf(META)[0].id), levelTestId(META.id, 1), finalTestId(META.id)];
  for (const lang of ['nl', 'en']) for (const id of ids) {
    const root = open(lang, id);
    assert.ok(root.querySelector('.test-start'), `${lang} ${id}: the start screen`);
    assert.equal(count(root, LINES[lang]), 1, `${lang} ${id}`);
    assert.equal(root.textContent.split(LINES[lang]).length, 2, `${lang} ${id}: nowhere else`);
  }
});

test('the card of a test that is still coming does not hold the line', () => {
  const at = BANKS.indexOf(META.id);
  BANKS.splice(at, 1);
  try {
    for (const lang of ['nl', 'en']) {
      const root = open(lang, levelTestId(META.id, 1));
      assert.ok(root.querySelector('.test-coming'), lang);
      assert.equal(root.textContent.includes(LINES[lang]), false, lang);
    }
  } finally { BANKS.splice(at, 0, META.id); }
});
