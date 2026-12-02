// k95-tf-level-for.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k95-tf-level-for.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { levelFor } from '../src/physics.js';
test('Stufe aus gefangenen Tropfen', () => {
  assert.equal(levelFor(0), 1);
  assert.equal(levelFor(7), 1);
  assert.equal(levelFor(8), 2);
  assert.equal(levelFor(15), 2);
  assert.equal(levelFor(16), 3);
});
