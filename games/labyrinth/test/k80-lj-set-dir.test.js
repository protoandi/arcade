// k80-lj-set-dir.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k80-lj-set-dir.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState, setDir } from '../src/game.js';
test('Richtung vormerken', () => {
  const s0 = createState(); const s = setDir(s0, 'left');
  assert.deepEqual(s.player, { x: 10, y: 10, dir: null, next: 'left' }); assert.equal(s0.player.next, null);
});
