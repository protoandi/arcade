// k08-bounce-paddle.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test test/k08-bounce-paddle.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bounceOffPaddle } from '../src/physics.js';
const L = { x: 20, y: 210, w: 12, h: 80 }, R = { x: 768, y: 210, w: 12, h: 80 };
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' ≈ ' + b);
test('Mitte links: gerade zurück, 5 % schneller, vor den Schläger gesetzt', () => {
  const b = bounceOffPaddle({ x: 25, y: 245, size: 10, vx: -300, vy: 0 }, L);
  near(b.vx, 315); near(b.vy, 0); assert.equal(b.x, 32); assert.equal(b.size, 10);
});
test('Mitte rechts: nach links', () => {
  const b = bounceOffPaddle({ x: 765, y: 245, size: 10, vx: 300, vy: 0 }, R);
  near(b.vx, -315); assert.equal(b.x, 758);
});
test('Oberkante: 45° nach oben', () => {
  const b = bounceOffPaddle({ x: 25, y: 205, size: 10, vx: -300, vy: 0 }, L);
  near(b.vx, 315 * Math.cos(Math.PI / 4)); near(b.vy, -315 * Math.sin(Math.PI / 4));
});
