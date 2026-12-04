// k118-sg-dir-from-key.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k118-sg-dir-from-key.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirFromKey } from '../src/game.js';
test('Pfeiltasten', () => {
  assert.deepEqual(dirFromKey('ArrowUp'), { x: 0, y: -1 });
  assert.deepEqual(dirFromKey('ArrowDown'), { x: 0, y: 1 });
  assert.deepEqual(dirFromKey('ArrowLeft'), { x: -1, y: 0 });
  assert.deepEqual(dirFromKey('ArrowRight'), { x: 1, y: 0 });
});
test('WASD', () => {
  assert.deepEqual(dirFromKey('w'), { x: 0, y: -1 });
  assert.deepEqual(dirFromKey('s'), { x: 0, y: 1 });
  assert.deepEqual(dirFromKey('a'), { x: -1, y: 0 });
  assert.deepEqual(dirFromKey('d'), { x: 1, y: 0 });
});
test('Andere Tasten: keine Richtung', () => {
  assert.equal(dirFromKey(' '), null);
  assert.equal(dirFromKey('x'), null);
  assert.equal(dirFromKey('Enter'), null);
});
