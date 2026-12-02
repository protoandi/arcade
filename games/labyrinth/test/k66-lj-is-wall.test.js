// k66-lj-is-wall.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k66-lj-is-wall.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMap, isWall } from '../src/maze.js';
const T = ['#####', '#.o.#', '#.#.#', '#P.J#', '#####'];
test('Wand und Rand', () => {
  const m = parseMap(T);
  assert.equal(isWall(m, 0, 0), true); assert.equal(isWall(m, 2, 2), true); assert.equal(isWall(m, 1, 1), false);
  assert.equal(isWall(m, -1, 1), true); assert.equal(isWall(m, 5, 1), true); assert.equal(isWall(m, 1, 9), true);
});
