// k112-sg-hits-wall.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k112-sg-hits-wall.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hitsWall } from '../src/logic.js';
test('Felder im Spielfeld sind keine Wand', () => {
  assert.equal(hitsWall({ x: 0, y: 0 }), false);
  assert.equal(hitsWall({ x: 15, y: 15 }), false);
  assert.equal(hitsWall({ x: 8, y: 3 }), false);
});
test('Felder außerhalb sind Wand', () => {
  assert.equal(hitsWall({ x: -1, y: 5 }), true);
  assert.equal(hitsWall({ x: 16, y: 5 }), true);
  assert.equal(hitsWall({ x: 5, y: -1 }), true);
  assert.equal(hitsWall({ x: 5, y: 16 }), true);
});
