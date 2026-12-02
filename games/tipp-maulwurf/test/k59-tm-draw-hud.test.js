// k59-tm-draw-hud.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k59-tm-draw-hud.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawHud } from '../src/render.js';
const st = (o = {}) => ({ stufe: 1, mode: 'arcade', level: 1, moles: [], target: -1, correct: 0, errors: 0, chars: 0, score: 0, streak: 0, lives: 5, time: 0, spawnIn: 0.5, over: false, ...o });
const mole = (hole, word, typed = '', left = 5) => ({ hole, word, typed, time: 5, left });
const mock = () => { const c = { rects: [], texts: [], styles: [], tstyles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); };
  c.fillText = (t, x, y) => { c.texts.push([t, x, y]); c.tstyles.push(c.fillStyle); };
  c.measureText = (t) => ({ width: t.length * 10 }); return c; };
test('Arcade mit Herzen', () => {
  const c = mock(); drawHud(c, st({ level: 2, score: 40, lives: 3, streak: 4 }));
  assert.deepEqual(c.texts.map((t) => t[0]), ['LEVEL 2', 'PUNKTE 40', '♥♥♥', 'SERIE 4']);
});
test('Übung', () => { const c = mock(); drawHud(c, st({ mode: 'uebung' })); assert.equal(c.texts[2][0], 'ÜBUNG'); });
