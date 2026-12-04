// k116-sg-create-state.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k116-sg-create-state.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState } from '../src/state.js';
test('Startzustand', () => {
  assert.deepEqual(createState(), {
    snake: [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }],
    dir: { x: 1, y: 0 }, food: { x: 12, y: 8 }, score: 0, timer: 0, over: false });
});
test('Jeder Aufruf liefert ein neues Objekt', () => {
  const a = createState(); a.snake.push({ x: 0, y: 0 }); a.dir.x = 5;
  assert.equal(createState().snake.length, 3);
  assert.equal(createState().dir.x, 1);
});
