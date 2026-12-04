// k117-sg-tick.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/schlange/test/k117-sg-tick.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tick } from '../src/state.js';
const mk = (extra = {}) => ({ snake: [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }], dir: { x: 1, y: 0 }, food: { x: 12, y: 8 }, score: 0, timer: 0, over: false, ...extra });
test('Vorrücken: Kopf vorne, Schwanz weg, gleiche Länge', () => {
  const r = tick(mk(), null, () => 0);
  assert.deepEqual(r.snake, [{ x: 9, y: 8 }, { x: 8, y: 8 }, { x: 7, y: 8 }]);
  assert.deepEqual([r.score, r.over], [0, false]);
  assert.deepEqual(r.food, { x: 12, y: 8 });
});
test('Abbiegen nach Wunsch, Umkehren wird ignoriert', () => {
  assert.deepEqual(tick(mk(), { x: 0, y: -1 }, () => 0).snake[0], { x: 8, y: 7 });
  const u = tick(mk(), { x: 0, y: -1 }, () => 0);
  assert.deepEqual(u.dir, { x: 0, y: -1 });
  const r = tick(mk(), { x: -1, y: 0 }, () => 0);
  assert.deepEqual(r.snake[0], { x: 9, y: 8 });
  assert.deepEqual(r.dir, { x: 1, y: 0 });
});
test('Futter fressen: wachsen, ein Punkt, neues Futter auf freiem Feld', () => {
  const r = tick(mk({ food: { x: 9, y: 8 } }), null, () => 0);
  assert.deepEqual(r.snake, [{ x: 9, y: 8 }, { x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }]);
  assert.equal(r.score, 1);
  assert.deepEqual(r.food, { x: 0, y: 0 });
  assert.equal(r.over, false);
});
test('Wand beendet das Spiel', () => {
  const s = mk({ snake: [{ x: 15, y: 8 }, { x: 14, y: 8 }, { x: 13, y: 8 }] });
  const r = tick(s, null, () => 0);
  assert.equal(r.over, true);
  assert.deepEqual(r.snake, s.snake);
});
test('Eigener Körper beendet das Spiel, der abziehende Schwanz nicht', () => {
  const ring = [{ x: 5, y: 5 }, { x: 5, y: 6 }, { x: 4, y: 6 }, { x: 4, y: 5 }, { x: 4, y: 4 }, { x: 6, y: 4 }, { x: 6, y: 5 }];
  assert.equal(tick({ ...mk(), snake: ring, dir: { x: 0, y: -1 }, food: { x: 0, y: 0 } }, { x: -1, y: 0 }, () => 0).over, true);
  const quadrat = [{ x: 5, y: 5 }, { x: 5, y: 6 }, { x: 4, y: 6 }, { x: 4, y: 5 }];
  const r = tick({ ...mk(), snake: quadrat, dir: { x: 0, y: -1 }, food: { x: 0, y: 0 } }, { x: -1, y: 0 }, () => 0);
  assert.equal(r.over, false);
  assert.deepEqual(r.snake[0], { x: 4, y: 5 });
});
test('Eingabe bleibt unverändert, andere Felder bleiben', () => {
  const s = mk({ timer: 0.05 });
  const r = tick(s, null, () => 0);
  assert.equal(s.snake.length, 3); assert.deepEqual(s.snake[0], { x: 8, y: 8 });
  assert.equal(r.timer, 0.05);
});
