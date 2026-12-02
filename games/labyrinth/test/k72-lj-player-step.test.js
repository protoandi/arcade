// k72-lj-player-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k72-lj-player-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { playerStep } from '../src/actors.js';
import { parseMap } from '../src/maze.js';
const T = ['#####', '#.o.#', '#.#.#', '#P.J#', '#####'];
const m = parseMap(T);
test('Geradeaus weiter', () => { assert.deepEqual(playerStep(m, { x: 1, y: 3, dir: 'right', next: null }), { x: 2, y: 3, dir: 'right', next: null }); });
test('Abbiegen, sobald frei', () => {
  assert.deepEqual(playerStep(m, { x: 1, y: 3, dir: 'right', next: 'up' }), { x: 1, y: 2, dir: 'up', next: null });
});
test('Wunsch bleibt gemerkt, solange zu', () => {
  assert.deepEqual(playerStep(m, { x: 2, y: 3, dir: 'right', next: 'up' }), { x: 3, y: 3, dir: 'right', next: 'up' });
});
test('An der Wand stehen bleiben', () => { assert.deepEqual(playerStep(m, { x: 3, y: 3, dir: 'right', next: null }), { x: 3, y: 3, dir: 'right', next: null }); });
