// The World knowledge map (design step 2): six places in two zones, not shown yet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODULES, FIELDS } from '../src/content/courses/index.js';
import { mapFor } from '../src/content/courses/maps/index.js';
import { checkMap } from '../src/content/courses/validate.js';

test('the world map passes the map rules, wide and on the phone, with every world module as a place', () => {
  const map = mapFor('world');
  assert.ok(map && map.phone);
  const fields = FIELDS.filter((f) => f.subject === 'world');
  const ids = MODULES.filter((m) => m.subject === 'world').map((m) => m.id).sort();
  for (const m of [map, { subject: map.subject, ...map.phone }]) {
    assert.deepEqual(checkMap(m, MODULES, FIELDS), []);
    assert.deepEqual(m.zones.map((z) => [z.field, z.label]), fields.map((f) => [f.id, f.title]));
    assert.deepEqual(m.places.map((p) => p.module).sort(), ids);
  }
});
