// k75-lj-reset-actors.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k75-lj-reset-actors.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState, resetActors } from '../src/game.js';
test('Alle zurück an den Start', () => {
  const s0 = createState(); s0.player = { x: 1, y: 1, dir: 'up', next: 'left' }; s0.hunters[0] = { ...s0.hunters[0], x: 5, y: 5 };
  const s = resetActors({ ...s0, pTimer: 0.1, hTimer: 0.2, score: 70 });
  assert.deepEqual(s.player, { x: 10, y: 10, dir: null, next: null }); assert.deepEqual([s.hunters[0].x, s.hunters[0].y], [9, 8]);
  assert.deepEqual([s.pTimer, s.hTimer, s.score], [0, 0, 70]);
});
