// k58-tm-draw-field.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k58-tm-draw-field.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawField } from '../src/render.js';
const st = (o = {}) => ({ stufe: 1, mode: 'arcade', level: 1, moles: [], target: -1, correct: 0, errors: 0, chars: 0, score: 0, streak: 0, lives: 5, time: 0, spawnIn: 0.5, over: false, ...o });
const mole = (hole, word, typed = '', left = 5) => ({ hole, word, typed, time: 5, left });
const mock = () => { const c = { rects: [], texts: [], styles: [], tstyles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); };
  c.fillText = (t, x, y) => { c.texts.push([t, x, y]); c.tstyles.push(c.fillStyle); };
  c.measureText = (t) => ({ width: t.length * 10 }); return c; };
test('Hintergrund und 9 Löcher', () => {
  const c = mock(); drawField(c, st());
  assert.equal(c.rects.length, 10); assert.deepEqual(c.rects[0], [0, 0, 800, 600]); assert.deepEqual(c.rects[1], [90, 200, 180, 30]);
});
test('Maulwurf mit Zeitbalken und Wort; gewählter in anderer Farbe', () => {
  const c = mock(); drawField(c, st({ moles: [{ hole: 0, word: 'hut', typed: '', time: 4, left: 2 }, { hole: 1, word: 'see', typed: 's', time: 4, left: 4 }], target: 1 }));
  assert.equal(c.rects.length, 14);
  assert.deepEqual(c.rects[2], [130, 140, 100, 70]); assert.deepEqual(c.rects[3], [90, 234, 90, 6]);
  assert.notEqual(c.styles[2], c.styles[5]);
  assert.deepEqual(c.texts[0], ['hut', 165, 130]);
});
