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
Labyrinth-Jagd: `main.js` startet Spielschleife und Tasten.

## Schritte
Datei: `games/labyrinth/src/main.js` (ganze Datei) · Erwartete Werte stehen in `games/labyrinth/test/k86-lj-main.test.js` (nur lesen).
1. Schreibe die Datei vollständig mit genau diesem Inhalt (vorhandenen Inhalt ersetzen, sonst neu anlegen):
```js
// main.js – Einstieg im Browser: Richtungstasten, Leertaste, Spielschleife. Abhängig: game, actors, render
import { createState, step, setDir, press } from './game.js';
import { keyToDir } from './actors.js';
import { render } from './render.js';

const ctx = document.getElementById('spiel').getContext('2d');
let s = createState();
let last = 0;

// Pfeile/WASD merken die Richtung, Leertaste = neu bzw. weiter
document.addEventListener('keydown', (e) => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const dir = keyToDir(k);
  if (dir) s = setDir(s, dir);
  else if (k === ' ') s = press(s);
  else return;
  e.preventDefault();
});

// Ein Frame: Schritt rechnen, zeichnen
function frame(t) {
  const dt = Math.min((t - last) / 1000, 0.05);
  last = t;
  s = step(s, dt, Math.random);
  render(ctx, s);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

```

## Test
`node --test games/labyrinth/test/k86-lj-main.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 4e4bbf5, 80s – Die Datei `games/labyrinth/src/main.js` wurde vollständig mit dem in der Karte vorgegebenen Inhalt überschrieben. Sie importiert `createState`, `step`, `setDir`, `press` aus `game.js`, `keyToDir` aus `actors.js` und `render` aus `render.js`, setzt den Canvas-Context, registriert den `keydown`-Listener und startet die `requestAnimationFrame`-Spielschleife.
