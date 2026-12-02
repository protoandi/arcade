// k84-lj-draw-hud.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k84-lj-draw-hud.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawHud } from '../src/render.js';
import { createState } from '../src/game.js';
const mock = () => { const c = { rects: [], texts: [], styles: [] };
  c.fillRect = (...a) => { c.rects.push(a); c.styles.push(c.fillStyle); }; c.fillText = (...a) => c.texts.push(a[0]); return c; };
test('Kopfzeile', () => { const c = mock(); drawHud(c, createState()); assert.deepEqual(c.texts, ['PUNKTE 0', 'LEVEL 1', 'LEBEN 3']); });
test('Meldungen', () => {
  let c = mock(); drawHud(c, { ...createState(), over: true }); assert.deepEqual(c.texts.slice(3), ['GAME OVER', 'LEERTASTE = NEU']);
  c = mock(); drawHud(c, { ...createState(), won: true }); assert.deepEqual(c.texts.slice(3), ['LEVEL GESCHAFFT!', 'LEERTASTE = WEITER']);
});
