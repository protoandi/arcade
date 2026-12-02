// k14-pressed-to-dirs.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k14-pressed-to-dirs.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pressedToDirs } from '../src/input.js';
test('Richtungen aus gedrückten Tasten', () => {
  assert.deepEqual(pressedToDirs(new Set()), { left: 0, right: 0 });
  assert.deepEqual(pressedToDirs(new Set(['w'])), { left: -1, right: 0 });
  assert.deepEqual(pressedToDirs(new Set(['s', 'ArrowUp'])), { left: 1, right: -1 });
  assert.deepEqual(pressedToDirs(new Set(['w', 's', 'ArrowDown'])), { left: 0, right: 1 });
});
