---
status: offen
projekt: arcade
prio: 2
sprint: 3
stufe: 1
schaetzung: 2
von: mensch
erstellt: 2026-12-04
---
## Ziel
Schlange: Ein Feld außerhalb des Spielfelds zählt als Wand.

## Schritte
Datei: `games/schlange/src/logic.js` · Funktion: `hitsWall(p)` · Erwartete Werte stehen in `games/schlange/test/k112-sg-hits-wall.test.js` (nur lesen).
1. Ersetze in `hitsWall` nur die Zeile `throw new Error('TODO k112');` durch:
```js
  return p.x < 0 || p.x >= COLS || p.y < 0 || p.y >= ROWS;
```

## Test
`node --test games/schlange/test/k112-sg-hits-wall.test.js`

## Ergebnis
-
