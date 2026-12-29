// The cheat sheet has one door, the module page (design 2026-12-24, section 3), and it only reads: no other screen, so
// never a practice test, opens it, and its files cannot write or send anything.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
import { defaultState } from '../src/core/storage.js';
import { loadModule, SHEETS } from '../src/content/courses/index.js';
import { translator } from '../src/i18n.js';

installFakeDom();
const { renderModule } = await import('../src/ui/modulescreen.js');
const root = new URL('../src/', import.meta.url);
const read = (f) => readFileSync(new URL(f, root), 'utf8');
const files = (dir) => readdirSync(new URL(dir, root), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'vendor' ? [] : files(`${dir}${e.name}/`)) : e.name.endsWith('.js') ? [`${dir}${e.name}`] : []));

test("the route 'sheet' is named in app.js, the module page and the sheet's own retry only", () => {
  const who = files('./').filter((f) => !f.includes('content/') && f !== './i18n.js').filter((f) => /\bgo\(\s*'sheet'|^\s*sheet: load/m.test(read(f)));
  assert.deepEqual(who.sort(), ['./app.js', './ui/modulescreen.js', './ui/sheet.js', './ui/sheetloader.js']);
});

test('the sheet files write and send nothing', () => {
  for (const f of ['ui/sheet.js', 'ui/sheetloader.js', 'core/sheet.js', ...SHEETS.map((id) => `content/courses/sheets/${id}.js`)]) {
    const src = read(f);
    assert.doesNotMatch(src, /from\s*'[^']*(storage|sync|syncer|cloud)\.js'/, f);
    assert.doesNotMatch(src, /setState|localStorage|fetch\(/, f);
  }
});

test('the module page has one quiet line to the sheet, only where there is one', async () => {
  const page = async (moduleId) => {
    const calls = [];
    const app = { t: translator('nl'), lang: 'nl', state: defaultState(), today: () => '2026-12-29', go: (...x) => calls.push(x), setSubject() {}, setState(s) { this.state = s; }, openModule: (s, m) => loadModule(s, m, 'nl') };
    const el = document.createElement('div');
    renderModule(app, { subject: moduleId.split('.')[0], moduleId }, el);
    await new Promise((r) => setTimeout(r, 20));
    return { el, calls };
  };
  const with_ = await page('eng.flow');
  const doors = with_.el.querySelectorAll('.sheet-door');
  assert.equal(doors.length, 1);
  assert.match(doors[0].textContent, /Spiekkaart/);
  assert.ok(!/btn/.test(doors[0].className), 'quiet: no button style');
  doors[0].click();
  assert.deepEqual(with_.calls.at(-1), ['sheet', { subject: 'eng', moduleId: 'eng.flow' }]);
  assert.equal((await page('pm.plan')).el.querySelector('.sheet-door'), null);
});
