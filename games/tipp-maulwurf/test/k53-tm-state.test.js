// k53-tm-state.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k53-tm-state.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState } from '../src/game.js';
test('Anfangszustand', () => {
  assert.deepEqual(createState(3, 'uebung'), { stufe: 3, mode: 'uebung', level: 1, moles: [], target: -1, correct: 0, errors: 0,
    chars: 0, score: 0, streak: 0, lives: 5, time: 0, spawnIn: 0.5, over: false });
});
