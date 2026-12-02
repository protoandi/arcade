// k24-bb-bounce-paddle.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/blockbrecher/test/k24-bb-bounce-paddle.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bounceOffPaddle } from '../src/physics.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' ≈ ' + b);
const p = { x: 100, y: 440, w: 90, h: 12 };
test('Mitte: senkrecht nach oben, über den Schläger gesetzt', () => {
  const b = bounceOffPaddle({ x: 141, y: 436, size: 8, vx: 192, vy: 256 }, p);
  near(b.vx, 0); near(b.vy, -320); assert.equal(b.y, 432);
});
test('Rechter Rand: 60° nach rechts oben', () => {
  const b = bounceOffPaddle({ x: 186, y: 436, size: 8, vx: 0, vy: 320 }, p);
  near(b.vx, 320 * Math.sin(Math.PI / 3)); near(b.vy, -320 * Math.cos(Math.PI / 3));
});
test('Linke Hälfte: nach links', () => { assert.ok(bounceOffPaddle({ x: 110, y: 436, size: 8, vx: 0, vy: 320 }, p).vx < 0); });
