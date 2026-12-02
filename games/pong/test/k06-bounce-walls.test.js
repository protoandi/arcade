// k06-bounce-walls.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k06-bounce-walls.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bounceWalls } from '../src/physics.js';
test('oben abprallen', () => {
  assert.deepEqual(bounceWalls({ x: 50, y: -4, size: 10, vx: 1, vy: -100 }), { x: 50, y: 0, size: 10, vx: 1, vy: 100 });
});
test('unten abprallen', () => {
  assert.deepEqual(bounceWalls({ x: 50, y: 495, size: 10, vx: 1, vy: 100 }), { x: 50, y: 490, size: 10, vx: 1, vy: -100 });
});
test('in der Mitte unverändert', () => {
  const b = { x: 50, y: 200, size: 10, vx: 1, vy: 100 };
  assert.deepEqual(bounceWalls(b), b);
});
