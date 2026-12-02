// k65-lj-parse-map.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k65-lj-parse-map.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMap, MAP } from '../src/maze.js';
const T = ['#####', '#.o.#', '#.#.#', '#P.J#', '#####'];
test('Kleine Karte', () => {
  const m = parseMap(T);
  assert.equal(m.w, 5); assert.equal(m.h, 5);
  assert.deepEqual(m.walls[2], [true, false, true, false, true]);
  assert.deepEqual(m.dots, ['1,1', '3,1', '1,2', '3,2', '2,3']);
  assert.deepEqual(m.pills, ['2,1']); assert.deepEqual(m.start, { x: 1, y: 3 }); assert.deepEqual(m.homes, [{ x: 3, y: 3 }]);
});
test('Spielkarte', () => {
  const m = parseMap(MAP);
  assert.equal(m.dots.length, 151); assert.equal(m.pills.length, 4); assert.deepEqual(m.start, { x: 10, y: 10 }); assert.equal(m.homes.length, 3);
});
