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
Flatterflug: `createState` liefert den Anfangszustand.

## Schritte
Datei: `games/flatterflug/src/state.js` · Funktion: `createState()` · Erwartete Werte stehen in `games/flatterflug/test/k02-ff-state.test.js` (nur lesen).
1. Ersetze in `createState` nur die Zeile `throw new Error('TODO k02');` durch:
```js
  return { bird: { y: (GROUND - BIRD_SIZE) / 2, vy: 0 }, pipes: [], timer: 0, score: 0, started: false, over: false };
```

## Test
`node --test games/flatterflug/test/k02-ff-state.test.js`

## Ergebnis
- Nacht 2026-11-27: Test rot (Exit 127): 
- Nacht 2026-11-30: Test rot (Exit 127): 
- Nacht 2026-11-30: Test rot (Exit 127): 
- Nacht 2026-12-01: getestet, Commit 42c7217, 96s – Ersetze in `createState` die TODO-Zeile durch die korrekte Initialisierung des Anfangszustands mit `bird.y = 288`, berechnet aus `(GROUND - BIRD_SIZE) / 2`.
