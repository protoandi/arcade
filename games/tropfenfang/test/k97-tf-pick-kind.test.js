// k97-tf-pick-kind.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k97-tf-pick-kind.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickKind } from '../src/physics.js';
test('Tropfenart aus Zufallszahl', () => {
  assert.equal(pickKind(0), 'poison');
  assert.equal(pickKind(0.149), 'poison');
  assert.equal(pickKind(0.15), 'gold');
  assert.equal(pickKind(0.249), 'gold');
  assert.equal(pickKind(0.25), 'water');
  assert.equal(pickKind(0.999), 'water');
});
