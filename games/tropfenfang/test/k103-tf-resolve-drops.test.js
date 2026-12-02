// k103-tf-resolve-drops.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k103-tf-resolve-drops.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveDrops } from '../src/state.js';
import { createState } from '../src/state.js';
const mit = (drops, extra = {}) => ({ ...createState(), drops, ...extra });
const drin = (kind) => ({ x: 240, y: 595, kind });      // im Eimer (Eimer x = 200)
const unten = (kind) => ({ x: 100, y: 700, kind });     // verpasst
const mitte = (kind) => ({ x: 100, y: 300, kind });     // fällt noch
test('Gefangenes Wasser: 1 Punkt, zählt als gefangen', () => {
  const r = resolveDrops(mit([drin('water')]));
  assert.deepEqual([r.score, r.caught, r.lives, r.drops.length], [1, 1, 3, 0]);
});
test('Gefangenes Gold: 5 Punkte, zählt als gefangen', () => {
  const r = resolveDrops(mit([drin('gold')]));
  assert.deepEqual([r.score, r.caught, r.lives, r.drops.length], [5, 1, 3, 0]);
});
test('Gefangenes Gift: ein Leben weniger, keine Punkte, zählt nicht als gefangen', () => {
  const r = resolveDrops(mit([drin('poison')]));
  assert.deepEqual([r.score, r.caught, r.lives, r.drops.length], [0, 0, 2, 0]);
});
test('Verpasstes Wasser oder Gold kostet ein Leben, verpasstes Gift nichts', () => {
  assert.equal(resolveDrops(mit([unten('water')])).lives, 2);
  assert.equal(resolveDrops(mit([unten('gold')])).lives, 2);
  const g = resolveDrops(mit([unten('poison')]));
  assert.deepEqual([g.lives, g.score, g.caught, g.drops.length], [3, 0, 0, 0]);
});
test('Fallende Tropfen bleiben, alles zusammen wird verrechnet', () => {
  const f = mitte('water');
  const r = resolveDrops(mit([drin('water'), f, unten('water'), drin('gold')], { score: 10, caught: 4, lives: 3 }));
  assert.deepEqual([r.score, r.caught, r.lives], [16, 6, 2]);
  assert.deepEqual(r.drops, [f]);
});
test('Eingabe bleibt unverändert, andere Felder bleiben', () => {
  const s = mit([drin('water')], { timer: 0.4 });
  const r = resolveDrops(s);
  assert.equal(s.drops.length, 1); assert.equal(s.score, 0);
  assert.equal(r.timer, 0.4); assert.deepEqual(r.bucket, { x: 200 });
});
