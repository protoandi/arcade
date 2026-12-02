// k11-add-point.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k11-add-point.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addPoint } from '../src/score.js';
test('Punkt dazu, Original bleibt', () => {
  const s = { left: 1, right: 2 };
  assert.deepEqual(addPoint(s, 'left'), { left: 2, right: 2 });
  assert.deepEqual(addPoint(s, 'right'), { left: 1, right: 3 });
  assert.deepEqual(s, { left: 1, right: 2 });
});
