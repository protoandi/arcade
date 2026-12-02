// k26-bb-create-bricks.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k26-bb-create-bricks.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createBricks } from '../src/bricks.js';
test('60 Steine, Raster', () => {
  const b = createBricks();
  assert.equal(b.length, 60);
  assert.deepEqual(b[0], { x: 12, y: 60, w: 58, h: 18, row: 0, alive: true });
  assert.deepEqual(b[11], { x: 74, y: 82, w: 58, h: 18, row: 1, alive: true });
  assert.equal(b[59].x, 570); assert.equal(b[59].row, 5);
});
