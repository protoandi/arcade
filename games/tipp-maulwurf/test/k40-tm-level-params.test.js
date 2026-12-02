// k40-tm-level-params.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k40-tm-level-params.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { levelParams } from '../src/level.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' ≈ ' + b);
test('Stufe 1, Level 1', () => {
  const p = levelParams(1, 1);
  assert.deepEqual([p.lvl, p.minLen, p.maxLen, p.maxMoles], [1, 3, 5, 1]); near(p.secPerChar, 0.93);
});
test('Stufe und Level addieren sich', () => {
  const p = levelParams(3, 2);
  assert.deepEqual([p.lvl, p.minLen, p.maxLen, p.maxMoles], [4, 6, 8, 2]); near(p.secPerChar, 0.72);
});
test('Obergrenzen', () => {
  const p = levelParams(5, 20);
  assert.deepEqual([p.minLen, p.maxLen, p.maxMoles, p.secPerChar], [10, 12, 3, 0.3]);
});
