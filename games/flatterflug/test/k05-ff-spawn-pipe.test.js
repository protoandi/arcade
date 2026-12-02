// k05-ff-spawn-pipe.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k05-ff-spawn-pipe.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnPipe } from '../src/physics.js';
test('Röhre rechts, Lücke im erlaubten Bereich', () => {
  assert.deepEqual(spawnPipe(() => 0), { x: 480, gapY: 60, passed: false });
  assert.deepEqual(spawnPipe(() => 1), { x: 480, gapY: 370, passed: false });
  assert.equal(spawnPipe(() => 0.5).gapY, 215);
});
