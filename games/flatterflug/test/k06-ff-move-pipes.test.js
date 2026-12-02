// k06-ff-move-pipes.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k06-ff-move-pipes.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { movePipes } from '../src/physics.js';
test('Röhren nach links, verschwundene entfernt', () => {
  const p = [{ x: 300, gapY: 100, passed: false }, { x: -60, gapY: 100, passed: true }];
  assert.deepEqual(movePipes(p, 0.1), [{ x: 282, gapY: 100, passed: false }]);
  assert.equal(p[0].x, 300);
});
