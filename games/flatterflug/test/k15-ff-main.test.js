// k15-ff-main.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/flatterflug/test/k15-ff-main.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('main.js verdrahtet Schleife, Tasten, Rekord', () => {
  const m = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  for (const s of ['requestAnimationFrame', 'keydown', 'pointerdown', "getElementById('spiel')", 'step(', 'press(', 'render(', 'createState(', 'localStorage'])
    assert.ok(m.includes(s), 'fehlt: ' + s);
});
