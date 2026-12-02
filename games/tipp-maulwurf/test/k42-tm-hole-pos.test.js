// k42-tm-hole-pos.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k42-tm-hole-pos.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { holePos } from '../src/moles.js';
test('Raster 3 × 3', () => {
  assert.deepEqual(holePos(0), { x: 90, y: 110 });
  assert.deepEqual(holePos(1), { x: 310, y: 110 });
  assert.deepEqual(holePos(5), { x: 530, y: 270 });
  assert.deepEqual(holePos(6), { x: 90, y: 430 });
});
