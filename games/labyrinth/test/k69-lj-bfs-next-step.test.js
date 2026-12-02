// k69-lj-bfs-next-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k69-lj-bfs-next-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMap, bfsNextStep, MAP } from '../src/maze.js';
const T = ['#####', '#.o.#', '#.#.#', '#P.J#', '#####'];
test('Nächster Schritt auf dem kürzesten Weg', () => {
  const m = parseMap(T);
  assert.deepEqual(bfsNextStep(m, { x: 3, y: 3 }, { x: 1, y: 3 }), { x: 2, y: 3 });
  assert.deepEqual(bfsNextStep(m, { x: 3, y: 3 }, { x: 3, y: 1 }), { x: 3, y: 2 });
  assert.deepEqual(bfsNextStep(m, { x: 1, y: 1 }, { x: 3, y: 1 }), { x: 2, y: 1 });
});
test('Schon da oder unerreichbar: stehen bleiben', () => {
  const m = parseMap(T);
  assert.deepEqual(bfsNextStep(m, { x: 1, y: 1 }, { x: 1, y: 1 }), { x: 1, y: 1 });
  assert.deepEqual(bfsNextStep(m, { x: 1, y: 1 }, { x: 2, y: 2 }), { x: 1, y: 1 });
});
test('Jäger verlässt das Haus', () => {
  assert.deepEqual(bfsNextStep(parseMap(MAP), { x: 10, y: 8 }, { x: 10, y: 10 }), { x: 10, y: 7 });
});
