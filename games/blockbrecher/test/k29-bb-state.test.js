// k29-bb-state.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k29-bb-state.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState } from '../src/state.js';
test('Anfangszustand', () => {
  const s = createState();
  assert.deepEqual(s.paddle, { x: 275, y: 440, w: 90, h: 12 });
  assert.deepEqual(s.ball, { size: 8, x: 316, y: 432, vx: 0, vy: 0 });
  assert.equal(s.bricks.length, 60);
  assert.deepEqual([s.stuck, s.score, s.lives, s.won, s.over], [true, 0, 3, false, false]);
});
