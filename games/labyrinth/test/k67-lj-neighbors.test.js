// k67-lj-neighbors.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k67-lj-neighbors.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMap, neighbors } from '../src/maze.js';
const T = ['#####', '#.o.#', '#.#.#', '#P.J#', '#####'];
test('Nachbarn oben, links, unten, rechts', () => {
  const m = parseMap(T);
  assert.deepEqual(neighbors(m, { x: 1, y: 1 }), [{ x: 1, y: 2, dir: 'down' }, { x: 2, y: 1, dir: 'right' }]);
  assert.deepEqual(neighbors(m, { x: 2, y: 3 }).map((n) => n.dir), ['left', 'right']);
});
