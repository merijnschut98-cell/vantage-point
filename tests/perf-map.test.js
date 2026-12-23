// Perf wiring plan, F3: the Prestaties map. Eight places in three zones, one per field.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MODULES, FIELDS } from '../src/content/courses/index.js';
import { mapFor } from '../src/content/courses/maps/index.js';
import { checkMap } from '../src/content/courses/validate.js';

const DRAW = { goals: 'gate', kpis: 'dashboard', data: 'server', variation: 'board', dashboards: 'dashboard', rhythm: 'whiteboard', behaviour: 'desk', conversation: 'handshake' };
const fields = FIELDS.filter((f) => f.subject === 'perf');

test('the perf map passes the map rules, wide and on the phone', () => {
  const map = mapFor('perf');
  assert.ok(map && map.phone);
  assert.equal(map.subject, 'perf');
  for (const m of [map, { subject: map.subject, ...map.phone }]) {
    assert.deepEqual(checkMap(m, MODULES, FIELDS), []);
    assert.deepEqual(m.zones.map((z) => [z.field, z.label]), fields.map((f) => [f.id, f.title]));
    assert.deepEqual(Object.fromEntries(m.places.map((p) => [p.module.slice(5), p.draw])), DRAW);
  }
});

test('wide: one row of 104 high per zone; phone: rows of two, 58 high, a third place on its own row', () => {
  const map = mapFor('perf');
  const rows = (places) => [...new Set(places.map((p) => p.y))].map((y) => places.filter((p) => p.y === y).map((p) => p.module.slice(5)));
  assert.deepEqual(rows(map.places), [['goals', 'kpis'], ['data', 'variation', 'dashboards'], ['rhythm', 'behaviour', 'conversation']]);
  assert.ok(map.places.every((p) => p.h === 104));
  assert.deepEqual(rows(map.phone.places), [['goals', 'kpis'], ['data', 'variation'], ['dashboards'], ['rhythm', 'behaviour'], ['conversation']]);
  assert.ok(map.phone.places.every((p) => p.h === 58));
});

test('the perf map is precached', () => {
  assert.ok(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8').includes("'src/content/courses/maps/perf.js'"));
});
