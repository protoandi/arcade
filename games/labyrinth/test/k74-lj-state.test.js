// k74-lj-state.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k74-lj-state.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState } from '../src/game.js';
test('Anfangszustand', () => {
  const s = createState();
  assert.equal(s.dots.length, 151); assert.equal(s.pills.length, 4);
  assert.deepEqual(s.player, { x: 10, y: 10, dir: null, next: null });
  assert.deepEqual(s.hunters[2], { x: 11, y: 8, home: { x: 11, y: 8 }, wander: 0.6, release: 6 });
  assert.deepEqual([s.score, s.lives, s.level, s.scared, s.time, s.won, s.over], [0, 3, 1, 0, 0, false, false]);
  const n = createState(2, 500, 1); assert.deepEqual([n.level, n.score, n.lives], [2, 500, 1]);
});
