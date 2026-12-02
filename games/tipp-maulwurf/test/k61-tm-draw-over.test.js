// k61-tm-draw-over.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k61-tm-draw-over.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawOver } from '../src/render.js';
const st = (o = {}) => ({ stufe: 1, mode: 'arcade', level: 1, moles: [], target: -1, correct: 0, errors: 0, chars: 0, score: 0, streak: 0, lives: 5, time: 0, spawnIn: 0.5, over: false, ...o });
const mole = (hole, word, typed = '', left = 5) => ({ hole, word, typed, time: 5, left });
const mock = () => { const c = { rects: [], texts: [], styles: [], tstyles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); };
  c.fillText = (t, x, y) => { c.texts.push([t, x, y]); c.tstyles.push(c.fillStyle); };
  c.measureText = (t) => ({ width: t.length * 10 }); return c; };
test('Ergebnis und Statistik', () => {
  const c = mock(); drawOver(c, st({ over: true, score: 120, level: 3, chars: 150, errors: 50, time: 60 }));
  assert.deepEqual(c.texts.map((t) => t[0]), ['GAME OVER', 'PUNKTE 120 · LEVEL 3', 'TREFFSICHER 75 % · 30 WPM', 'ENTER = MENÜ']);
});
