// k63-tm-main.test.js – vorgegebener Test (nie vom Agenten ändern). Aufruf: node --test games/tipp-maulwurf/test/k63-tm-main.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('main.js verdrahtet Menü, Tippen und Schleife', () => {
  const m = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  for (const s of ['requestAnimationFrame', 'keydown', "getElementById('spiel')", 'createState(', 'step(', 'menuKey(', 'typeChar(', 'backspace(', 'render(', "'Enter'", "'Escape'", "'Backspace'"])
    assert.ok(m.includes(s), 'fehlt: ' + s);
});
