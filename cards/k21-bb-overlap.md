---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 3
von: mensch
erstellt: 2026-11-27
---
## Ziel
Blockbrecher: Überlappung von Ball und Rechteck wird erkannt.

## Schritte
Datei: `games/blockbrecher/src/physics.js` · Funktion: `overlap(ball, r)` · Erwartete Werte stehen in `games/blockbrecher/test/k21-bb-overlap.test.js` (nur lesen).
1. Ersetze in `overlap` nur die Zeile `throw new Error('TODO k21');` durch:
```js
  return ball.x < r.x + r.w && ball.x + ball.size > r.x && ball.y < r.y + r.h && ball.y + ball.size > r.y;
```

## Test
`node --test games/blockbrecher/test/k21-bb-overlap.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 1779349, 107s – Die `overlap`-Funktion in `physics.js` wurde ersetzt – statt `throw new Error('TODO k21')` enthält sie jetzt die AABB-Überlappungsprüfung.
