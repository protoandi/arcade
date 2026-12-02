// k71-lj-key-to-dir.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k71-lj-key-to-dir.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keyToDir } from '../src/actors.js';
test('Tasten', () => {
  assert.equal(keyToDir('ArrowUp'), 'up'); assert.equal(keyToDir('s'), 'down'); assert.equal(keyToDir('a'), 'left');
  assert.equal(keyToDir('ArrowRight'), 'right'); assert.equal(keyToDir('x'), null); assert.equal(keyToDir(' '), null);
});
