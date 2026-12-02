// k94-tf-fall-speed.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k94-tf-fall-speed.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fallSpeed } from '../src/physics.js';
test('Fallgeschwindigkeit steigt mit der Stufe', () => {
  assert.equal(fallSpeed(1), 140);
  assert.equal(fallSpeed(2), 160);
  assert.equal(fallSpeed(5), 220);
});
