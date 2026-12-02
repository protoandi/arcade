// k03-state.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k03-state.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState } from '../src/state.js';
test('Anfangszustand', () => {
  assert.deepEqual(createState(), {
    left:  { x: 20,  y: 210, w: 12, h: 80 },
    right: { x: 768, y: 210, w: 12, h: 80 },
    ball:  { x: 395, y: 245, size: 10, vx: 300, vy: 0 },
    score: { left: 0, right: 0 },
    paused: false, over: false, winner: null,
  });
});
test('jedes Mal ein neues Objekt', () => {
  assert.notEqual(createState(), createState());
});
