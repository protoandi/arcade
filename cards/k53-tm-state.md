---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 2
von: mensch
erstellt: 2026-11-27
---
## Ziel
Tipp-Maulwurf: `createState` liefert den Anfangszustand.

## Schritte
Datei: `games/tipp-maulwurf/src/game.js` · Funktion: `createState(stufe, mode)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k53-tm-state.test.js` (nur lesen).
1. Ersetze in `createState` nur die Zeile `throw new Error('TODO k53');` durch:
```js
  return { stufe, mode, level: 1, moles: [], target: -1, correct: 0, errors: 0, chars: 0, score: 0, streak: 0,
           lives: LIVES, time: 0, spawnIn: 0.5, over: false };
```

## Test
`node --test games/tipp-maulwurf/test/k53-tm-state.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 090b186, 51s – Die Zeile `throw new Error('TODO k53');` in `createState` wurde durch die Initialisierung des Startzustands mit allen erwarteten Feldern ersetzt.
