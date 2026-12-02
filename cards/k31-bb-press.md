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
Blockbrecher: Die Leertaste schießt den Ball ab und startet neu.

## Schritte
Datei: `games/blockbrecher/src/game.js` · Funktion: `press(state)` · Erwartete Werte stehen in `games/blockbrecher/test/k31-bb-press.test.js` (nur lesen).
1. Ersetze in `press` nur die Zeile `throw new Error('TODO k31');` durch:
```js
  if (state.over) return createState();
  if (state.stuck) return { ...state, stuck: false, ball: launch(state.ball) };
  return state;
```

## Test
`node --test games/blockbrecher/test/k31-bb-press.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 218e6fa, 50s – Die `throw new Error('TODO k31');`-Zeile in `press()` wurde durch die Logik ersetzt: Bei `state.over` wird ein neuer Zustand erzeugt, bei `state.stuck` wird der Ball abgeschossen, sonst wird der Zustand unverändert zurückgegeben.
