// k73-lj-hunter-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k73-lj-hunter-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hunterStep } from '../src/actors.js';
import { parseMap } from '../src/maze.js';
const T = ['#####', '#.o.#', '#.#.#', '#P.J#', '#####'];
const m = parseMap(T), h = { x: 3, y: 3, home: { x: 3, y: 3 }, wander: 0.5, release: 0 };
test('Verfolgen', () => { assert.deepEqual(hunterStep(m, h, { x: 1, y: 3 }, false, () => 0.9), { ...h, x: 2 }); });
test('Umherirren', () => { assert.deepEqual(hunterStep(m, h, { x: 1, y: 3 }, false, () => 0.1), { ...h, y: 2 }); });
test('Fliehen', () => { assert.deepEqual(hunterStep(m, { ...h, x: 2 }, { x: 3, y: 3 }, true, () => 0.9), { ...h, x: 1 }); });
