// k104-tf-dir-from-keys.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k104-tf-dir-from-keys.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirFromKeys } from '../src/game.js';
test('Nichts oder beides gedrückt: 0', () => {
  assert.equal(dirFromKeys(new Set()), 0);
  assert.equal(dirFromKeys(new Set(['ArrowLeft', 'ArrowRight'])), 0);
  assert.equal(dirFromKeys(new Set(['a', 'd'])), 0);
});
test('Links: -1', () => {
  assert.equal(dirFromKeys(new Set(['ArrowLeft'])), -1);
  assert.equal(dirFromKeys(new Set(['a'])), -1);
});
test('Rechts: 1, andere Tasten egal', () => {
  assert.equal(dirFromKeys(new Set(['ArrowRight'])), 1);
  assert.equal(dirFromKeys(new Set(['d', 'x'])), 1);
  assert.equal(dirFromKeys(new Set(['x'])), 0);
});
