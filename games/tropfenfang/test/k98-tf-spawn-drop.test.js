// k98-tf-spawn-drop.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tropfenfang/test/k98-tf-spawn-drop.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnDrop } from '../src/physics.js';
const folge = (...v) => { let i = 0; return () => v[i++]; };
test('Neuer Tropfen: erst Stelle, dann Art', () => {
  assert.deepEqual(spawnDrop(folge(0.5, 0.5)), { x: 240, y: -10, kind: 'water' });
  assert.deepEqual(spawnDrop(folge(0, 0.1)), { x: 10, y: -10, kind: 'poison' });
  assert.deepEqual(spawnDrop(folge(1, 0.2)), { x: 470, y: -10, kind: 'gold' });
});
test('rand wird genau zweimal gefragt', () => {
  let n = 0; spawnDrop(() => { n++; return 0.5; });
  assert.equal(n, 2);
});
