---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 6
von: mensch
erstellt: 2026-11-27
---
## Ziel
Blockbrecher: `main.js` startet Spielschleife und Tasten.

## Schritte
Datei: `games/blockbrecher/src/main.js` (ganze Datei) · Erwartete Werte stehen in `games/blockbrecher/test/k36-bb-main.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// main.js – Einstieg im Browser: Tasten, Spielschleife, Zeichnen. Abhängig: state, input, game, render
import { createState } from './state.js';
import { pressedToDir } from './input.js';
import { step, press } from './game.js';
import { render } from './render.js';

const ctx = document.getElementById('spiel').getContext('2d');
const keys = new Set();
let s = createState();
let last = 0;

// Pfeile/A/D merken, Leertaste = Abschuss bzw. neu
document.addEventListener('keydown', (e) => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (k === ' ') { e.preventDefault(); if (!e.repeat) s = press(s); return; }
  if (['ArrowLeft', 'ArrowRight', 'a', 'd'].includes(k)) { e.preventDefault(); keys.add(k); }
});
document.addEventListener('keyup', (e) => { keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key); });

// Ein Frame: Richtung holen, Schritt rechnen, zeichnen
function frame(t) {
  const dt = Math.min((t - last) / 1000, 0.05);
  last = t;
  s = step(s, pressedToDir(keys), dt);
  render(ctx, s);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

```

## Test
`node --test games/blockbrecher/test/k36-bb-main.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit a96fcab, 84s – `games/blockbrecher/src/main.js` wurde vollständig mit dem in der Karte vorgegebenen Inhalt überschrieben. Die Datei importiert state, input, game und render, setzt Event-Listener für keydown/keyup, startet die requestAnimationFrame-Spielschleife und ruft step sowie render pro Frame auf.
