// k76-lj-eat.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k76-lj-eat.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState, eat } from '../src/game.js';
test('Punkt fressen', () => {
  const s0 = { ...createState(), player: { x: 1, y: 1, dir: null, next: null } };
  const s = eat(s0); assert.equal(s.score, 10); assert.equal(s.dots.length, 150); assert.ok(!s.dots.includes('1,1'));
  assert.equal(eat(s), s);
});
test('Kraftpille', () => {
  const s = eat({ ...createState(), player: { x: 1, y: 3, dir: null, next: null } });
  assert.equal(s.score, 50); assert.equal(s.pills.length, 3); assert.equal(s.scared, 6);
});
