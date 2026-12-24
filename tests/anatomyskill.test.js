import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { anatomySkill } from '../scripts/anatomy-skill.mjs';

const put = (root, name, when) => {
  const dir = path.join(root, name, 'anatomy', 'skills', 'anatomy');
  fs.mkdirSync(dir, { recursive: true });
  fs.utimesSync(dir, when, when);
  return dir;
};

test('the newest synced anatomy folder is the default, and ANATOMY_SKILL wins over it', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'anatomy-'));
  put(root, 'b-old', new Date('2026-01-01'));
  const fresh = put(root, 'a-new', new Date('2026-12-01'));
  fs.mkdirSync(path.join(root, 'z-other-plugin'));
  assert.equal(anatomySkill({ env: {}, root }), fresh);
  assert.equal(anatomySkill({ env: { ANATOMY_SKILL: '/elsewhere' }, root }), '/elsewhere');
  fs.rmSync(root, { recursive: true });
});

test('no anatomy folder: one clear line', () => {
  assert.throws(() => anatomySkill({ env: {}, root: '/nowhere/at/all' }), (e) => /ANATOMY_SKILL/.test(e.message) && !e.message.includes('\n'));
});

test('no build file keeps its own anatomy folder', () => {
  const files = ['films', 'figures'].flatMap((d) => fs.readdirSync(d, { recursive: true }).filter((f) => f.endsWith('.mjs')).map((f) => path.join(d, f)));
  assert.deepEqual(files.filter((f) => /skills\/synced|process\.env\.ANATOMY_SKILL/.test(fs.readFileSync(f, 'utf8'))), []);
});
