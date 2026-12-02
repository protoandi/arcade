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
Flatterflug: Neue Röhren erscheinen rechts mit zufälliger Lücke.

## Schritte
Datei: `games/flatterflug/src/physics.js` · Funktion: `spawnPipe(rand)` · Erwartete Werte stehen in `games/flatterflug/test/k05-ff-spawn-pipe.test.js` (nur lesen).
1. Ersetze in `spawnPipe` nur die Zeile `throw new Error('TODO k05');` durch:
```js
  return { x: W, gapY: MARGIN + rand() * (GROUND - GAP - 2 * MARGIN), passed: false };
```

## Test
`node --test games/flatterflug/test/k05-ff-spawn-pipe.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 062de64, 78s – spawnPipe wurde ersetzt — gibt `{ x: W, gapY: MARGIN + rand() * (GROUND - GAP - 2 * MARGIN), passed: false }` zurück.
