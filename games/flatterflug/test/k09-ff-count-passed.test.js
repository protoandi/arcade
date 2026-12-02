// k09-ff-count-passed.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k09-ff-count-passed.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countPassed } from '../src/physics.js';
test('Röhre hinter dem Vogel zählt einmal', () => {
  const r = countPassed([{ x: 40, gapY: 100, passed: false }, { x: 55, gapY: 100, passed: false }, { x: 10, gapY: 100, passed: true }]);
  assert.equal(r.gained, 1);
  assert.deepEqual(r.pipes.map((p) => p.passed), [true, false, true]);
});
