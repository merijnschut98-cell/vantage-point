// The funnel plot: sites of different size on one rate, with exact binomial limits computed from the data.
// Design: docs/superpowers/specs/2026-12-22-chart-component-design.md, section 10.
//
// How the expected limits were worked out, apart from the code under test: Python with whole numbers only
// (math.comb, no floats). For p = a/b and size n the weight of k is comb(n,k) * a^k * (b-a)^(n-k), out of b^n.
// Lowest inside = the first k with sum(weights 0..k) * 1000 > b^n; highest inside = the last k with
// sum(weights k..n) * 1000 > b^n. Run for p = 1572/1850 (the sites together) and for p = 17/20; both give the
// counts below, and they are the percentages of the table in drafts/perf.variation/compare.README.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { binomialLimits } from '../src/core/chart.js';

// orders, on time, lowest and highest count inside
const SITES = [[20, 18, 11, 20], [30, 24, 19, 30], [40, 35, 26, 40], [60, 51, 42, 58], [80, 66, 57, 77], [100, 87, 73, 95],
  [140, 122, 105, 131], [180, 122, 137, 167], [220, 193, 170, 202], [260, 228, 202, 238], [320, 278, 251, 291], [400, 348, 317, 361]];
test('exact binomial limits, 0.1 percent on each side, as worked out with whole numbers', () => {
  for (const [n, , lo, hi] of SITES) for (const p of [0.85, 1572 / 1850]) assert.deepEqual(binomialLimits(n, p), [lo, hi], `${n} at ${p}`);
  assert.deepEqual(binomialLimits(5, 0.85), [1, 5]);
  assert.deepEqual(binomialLimits(1000, 0.5), [451, 549]);
  assert.deepEqual(binomialLimits(5000, 0.01), [30, 73], 'no underflow on a large site');
});
test('a tail of exactly 0.1 percent is outside, also where floats round it up', () => {
  assert.deepEqual(binomialLimits(3, 0.9), [1, 3]); // P(0) = 0.1^3, which floats give as 0.0010000000000000002
  assert.deepEqual(binomialLimits(3, 0.1), [0, 2]);
});
test('a rate of nothing or everything leaves no room', () => {
  assert.deepEqual(binomialLimits(10, 0), [0, 0]);
  assert.deepEqual(binomialLimits(10, 1), [10, 10]);
});

