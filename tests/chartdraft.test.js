// The draft picture perf.kpis.twolines. This file goes when the picture moves into src/content/courses/pictures/perf.kpis.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import pictures from '../docs/superpowers/content/drafts/perf.kpis/pictures.lead.js';
import { checkPictureData } from '../src/content/courses/validate.js';
import { chartWords } from '../src/core/chart.js';

test('perf.kpis.twolines is a valid chart, and the result follows the leading number by three weeks', () => {
  const pic = pictures['perf.kpis.twolines'];
  const errs = [];
  checkPictureData(pic, 'twolines', errs);
  assert.deepEqual(errs, []);
  assert.deepEqual(chartWords(pic, 'nl'), ['voorlopend cijfer', 'resultaat']);
  const [lead, result] = pic.panels.map((p) => p.series[0].values);
  assert.equal(result.findIndex((v) => v >= 85) - lead.findIndex((v) => v >= 70), 3);
});
