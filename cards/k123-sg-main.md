---
status: offen
projekt: arcade
prio: 2
sprint: 3
stufe: 1
schaetzung: 5
von: mensch
erstellt: 2026-12-04
---
## Ziel
Schlange: `main.js` startet Spielschleife, Tasten und Rekord.

## Schritte
Datei: `games/schlange/src/main.js` (ganze Datei) · Erwartete Werte stehen in `games/schlange/test/k123-sg-main.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// main.js – Einstieg im Browser: Pfeiltasten/WASD, Spielschleife, Rekord im localStorage. Abhängig: state, game, render
import { createState } from './state.js';
import { step, dirFromKey } from './game.js';
import { render } from './render.js';

const canvas = document.getElementById('spiel');
const ctx = canvas.getContext('2d');
let s = createState();
let wanted = null;
let best = Number(localStorage.getItem('schlange-rekord') || 0);
let last = 0;

// Tasten: Richtung merken; Leertaste startet nach Spielende neu
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && s.over) { s = createState(); wanted = null; }
  const d = dirFromKey(e.key);
  if (d) wanted = d;
  if (d || e.code === 'Space') e.preventDefault();
});

// Ein Frame: Schritt rechnen, Rekord merken, zeichnen
function frame(t) {
  const dt = Math.min((t - last) / 1000, 0.05);
  last = t;
  s = step(s, wanted, dt, Math.random);
  if (s.score > best) { best = s.score; localStorage.setItem('schlange-rekord', String(best)); }
  render(ctx, s, best);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

```

## Test
`node --test games/schlange/test/k123-sg-main.test.js`

## Ergebnis
-
