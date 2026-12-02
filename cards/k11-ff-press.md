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
Flatterflug: Leertaste startet, flattert und beginnt nach Spielende neu.

## Schritte
Datei: `games/flatterflug/src/game.js` · Funktion: `press(state)` · Erwartete Werte stehen in `games/flatterflug/test/k11-ff-press.test.js` (nur lesen).
1. Ersetze in `press` nur die Zeile `throw new Error('TODO k11');` durch:
```js
  if (state.over) return createState();
  return { ...state, started: true, bird: flap(state.bird) };
```

## Test
`node --test games/flatterflug/test/k11-ff-press.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit dceaacb, 38s – Die Zeile mit `throw new Error('TODO k11')` in der Funktion `press` wurde durch die Logik ersetzt, die den Zustand bei Spielende zurücksetzt und sonst den Flatterflug startet.
