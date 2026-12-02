// k20-bb-bounce-walls.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k20-bb-bounce-walls.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bounceWalls } from '../src/physics.js';
test('Links, rechts, oben', () => {
  assert.deepEqual(bounceWalls({ x: -2, y: 100, size: 8, vx: -100, vy: 50 }), { x: 0, y: 100, size: 8, vx: 100, vy: 50 });
  assert.deepEqual(bounceWalls({ x: 635, y: 100, size: 8, vx: 100, vy: 50 }), { x: 632, y: 100, size: 8, vx: -100, vy: 50 });
  assert.deepEqual(bounceWalls({ x: 100, y: -1, size: 8, vx: 100, vy: -50 }), { x: 100, y: 0, size: 8, vx: 100, vy: 50 });
});
test('Unten kein Abprall, Mitte unverändert', () => {
  assert.deepEqual(bounceWalls({ x: 100, y: 500, size: 8, vx: 0, vy: 50 }), { x: 100, y: 500, size: 8, vx: 0, vy: 50 });
});
