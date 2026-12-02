// k30-bb-pressed-to-dir.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k30-bb-pressed-to-dir.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pressedToDir } from '../src/input.js';
test('Richtung aus Tasten', () => {
  assert.equal(pressedToDir(new Set()), 0);
  assert.equal(pressedToDir(new Set(['ArrowLeft'])), -1);
  assert.equal(pressedToDir(new Set(['d'])), 1);
  assert.equal(pressedToDir(new Set(['a', 'ArrowRight'])), 0);
});
