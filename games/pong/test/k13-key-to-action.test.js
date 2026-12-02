// k13-key-to-action.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k13-key-to-action.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keyToAction } from '../src/input.js';
test('Tasten', () => {
  assert.deepEqual(keyToAction('w'), { side: 'left', dir: -1 });
  assert.deepEqual(keyToAction('S'), { side: 'left', dir: 1 });
  assert.deepEqual(keyToAction('ArrowUp'), { side: 'right', dir: -1 });
  assert.deepEqual(keyToAction('ArrowDown'), { side: 'right', dir: 1 });
  assert.equal(keyToAction('x'), null);
});
