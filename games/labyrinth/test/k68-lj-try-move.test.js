// k68-lj-try-move.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k68-lj-try-move.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMap, tryMove } from '../src/maze.js';
const T = ['#####', '#.o.#', '#.#.#', '#P.J#', '#####'];
test('Bewegen und an Wand stehen bleiben', () => {
  const m = parseMap(T), p = { x: 1, y: 1, dir: 'right' };
  assert.deepEqual(tryMove(m, p, 'right'), { x: 2, y: 1, dir: 'right' });
  assert.equal(tryMove(m, p, 'up'), p); assert.equal(tryMove(m, p, null), p);
});
