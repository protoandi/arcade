// k86-lj-main.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/labyrinth/test/k86-lj-main.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('main.js verdrahtet Schleife und Tasten', () => {
  const m = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  for (const s of ['requestAnimationFrame', 'keydown', "getElementById('spiel')", 'createState(', 'step(', 'setDir(', 'press(', 'keyToDir(', 'render('])
    assert.ok(m.includes(s), 'fehlt: ' + s);
});
