// k119-sg-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k119-sg-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { step } from '../src/game.js';
const mk = (extra = {}) => ({ snake: [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }], dir: { x: 1, y: 0 }, food: { x: 12, y: 8 }, score: 0, timer: 0, over: false, ...extra });
test('Vor Ablauf des Takts bewegt sich nichts, die Zeit sammelt sich', () => {
  const r = step(mk(), null, 0.1, () => 0);
  assert.equal(r.timer, 0.1);
  assert.deepEqual(r.snake[0], { x: 8, y: 8 });
});
test('Nach Ablauf bewegt sich die Schlange einmal, der Rest der Zeit bleibt', () => {
  const r = step(mk({ timer: 0.1 }), null, 0.1, () => 0);
  assert.deepEqual(r.snake[0], { x: 9, y: 8 });
  assert.ok(Math.abs(r.timer - 0.02) < 1e-9);
});
test('Der Takt hängt von der Punktzahl ab', () => {
  assert.deepEqual(step(mk({ score: 10, timer: 0.05 }), null, 0.04, () => 0).snake[0], { x: 9, y: 8 });
  assert.deepEqual(step(mk({ score: 0, timer: 0.05 }), null, 0.04, () => 0).snake[0], { x: 8, y: 8 });
});
test('Wunschrichtung wird im Schritt angewendet', () => {
  const r = step(mk({ timer: 0.2 }), { x: 0, y: 1 }, 0.01, () => 0);
  assert.deepEqual(r.snake[0], { x: 8, y: 9 });
});
test('Nach Spielende ändert sich nichts', () => {
  const s = mk({ over: true, timer: 0.3 });
  assert.equal(step(s, null, 1, () => 0), s);
});
