// k102-tf-create-state.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k102-tf-create-state.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState } from '../src/state.js';
test('Startzustand', () => {
  assert.deepEqual(createState(), { bucket: { x: 200 }, drops: [], score: 0, lives: 3, caught: 0, timer: 0, over: false });
});
test('Jeder Aufruf liefert ein neues Objekt', () => {
  const a = createState(); a.drops.push(1);
  assert.deepEqual(createState().drops, []);
});
