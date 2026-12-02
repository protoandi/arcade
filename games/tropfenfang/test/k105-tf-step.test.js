// k105-tf-step.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k105-tf-step.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { step } from '../src/game.js';
import { createState } from '../src/state.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);
const folge = (...v) => { let i = 0; return () => v[i++]; };
test('Nach Spielende ändert sich nichts', () => {
  const s = { ...createState(), over: true, lives: 0 };
  assert.deepEqual(step(s, 1, 0.1, () => 0.5), s);
});
test('Eimer bewegt sich', () => {
  assert.deepEqual(step(createState(), 1, 0.1, () => 0.5).bucket, { x: 238 });
});
test('Zu früh: kein neuer Tropfen, Zeit läuft', () => {
  const r = step({ ...createState(), timer: 0.2 }, 0, 0.1, () => 0.5);
  assert.equal(r.drops.length, 0); near(r.timer, 0.3);
});
test('Zeit voll: ein Tropfen erscheint, fällt im selben Schritt schon, Zeit wird abgezogen', () => {
  const r = step({ ...createState(), timer: 0.95 }, 0, 0.1, folge(0.5, 0.5));
  assert.equal(r.drops.length, 1);
  assert.equal(r.drops[0].x, 240); assert.equal(r.drops[0].kind, 'water'); near(r.drops[0].y, 4);
  near(r.timer, 0.05);
});
test('Auf höherer Stufe kommt der Tropfen früher (Stufe 3: Abstand 0,84 s)', () => {
  const hoch = step({ ...createState(), caught: 16, timer: 0.8 }, 0, 0.05, folge(0.5, 0.5));
  assert.equal(hoch.drops.length, 1);
  const tief = step({ ...createState(), caught: 0, timer: 0.8 }, 0, 0.05, folge(0.5, 0.5));
  assert.equal(tief.drops.length, 0);
});
test('Tropfen fallen mit der Geschwindigkeit der Stufe', () => {
  const r = step({ ...createState(), caught: 8, drops: [{ x: 100, y: 100, kind: 'water' }] }, 0, 0.5, () => 0.5);
  assert.deepEqual(r.drops, [{ x: 100, y: 180, kind: 'water' }]);
});
test('Gefangen: Punkt, Zähler, Tropfen weg', () => {
  const r = step({ ...createState(), drops: [{ x: 240, y: 575, kind: 'water' }] }, 0, 0.1, () => 0.5);
  assert.deepEqual([r.score, r.caught, r.lives, r.drops.length, r.over], [1, 1, 3, 0, false]);
});
test('Verpasst: ein Leben weniger', () => {
  const r = step({ ...createState(), drops: [{ x: 50, y: 640, kind: 'water' }] }, 0, 0.1, () => 0.5);
  assert.deepEqual([r.lives, r.over], [2, false]);
});
test('Letztes Leben verloren: Spiel vorbei', () => {
  const r = step({ ...createState(), lives: 1, drops: [{ x: 50, y: 640, kind: 'gold' }] }, 0, 0.1, () => 0.5);
  assert.deepEqual([r.lives, r.over], [0, true]);
});
test('Eingabe bleibt unverändert', () => {
  const s = createState(); step(s, 1, 0.5, () => 0.5);
  assert.deepEqual(s, createState());
});
