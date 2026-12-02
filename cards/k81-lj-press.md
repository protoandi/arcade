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
Labyrinth-Jagd: Die Leertaste startet neu oder das nächste Level.

## Schritte
Datei: `games/labyrinth/src/game.js` · Funktion: `press(state)` · Erwartete Werte stehen in `games/labyrinth/test/k81-lj-press.test.js` (nur lesen).
1. Ersetze in `press` nur die Zeile `throw new Error('TODO k81');` durch:
```js
  if (state.over) return createState();
  if (state.won) return createState(state.level + 1, state.score, state.lives);
  return state;
```
2. Nutze `createState` (Karte 74).

## Test
`node --test games/labyrinth/test/k81-lj-press.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 19f68fd, 93s – Die `press`-Funktion in `games/labyrinth/src/game.js` wurde ersetzt. Bei `state.over` wird ein neues Level gestartet, bei `state.won` das nächste Level mit erhaltenen Punkten und Leben, sonst bleibt der Zustand unverändert.
