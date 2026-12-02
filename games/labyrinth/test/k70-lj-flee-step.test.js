// k70-lj-flee-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k70-lj-flee-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMap, fleeStep } from '../src/maze.js';
const T = ['#####', '#.o.#', '#.#.#', '#P.J#', '#####'];
test('Weg vom Spieler', () => {
  const m = parseMap(T);
  assert.deepEqual(fleeStep(m, { x: 2, y: 1 }, { x: 1, y: 3 }), { x: 3, y: 1 });
  assert.deepEqual(fleeStep(m, { x: 2, y: 3 }, { x: 3, y: 3 }), { x: 1, y: 3 });
});
test('Gleichstand: erstes Feld', () => {
  assert.deepEqual(fleeStep(parseMap(T), { x: 2, y: 1 }, { x: 2, y: 3 }), { x: 1, y: 1 });
});
