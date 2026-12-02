---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 4
von: mensch
erstellt: 2026-11-27
---
## Ziel
Tipp-Maulwurf: Ein verpasster Maulwurf kostet im Arcade-Modus ein Leben.

## Schritte
Datei: `games/tipp-maulwurf/src/typing.js` · Funktion: `missMole(state, hole)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k49-tm-miss-mole.test.js` (nur lesen).
1. Ersetze in `missMole` nur die Zeile `throw new Error('TODO k49');` durch:
```js
  const lives = state.mode === 'arcade' ? state.lives - 1 : state.lives;
  return { ...state, moles: state.moles.filter((m) => m.hole !== hole), target: state.target === hole ? -1 : state.target,
           lives, streak: 0, over: lives <= 0 };
```

## Test
`node --test games/tipp-maulwurf/test/k49-tm-miss-mole.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit f4e29a0, 68s – Die Funktion `missMole` in `games/tipp-maulwurf/src/typing.js` wurde ersetzt. Im Arcade-Modus wird ein Leben abgezogen, der Maulwurf aus der Liste entfernt, das Ziel auf -1 gesetzt falls es das verpasste war, die Serie auf 0 und over auf true wenn die Leben auf 0 fallen. Im Übungsmodus gibt es keinen Lebensabzug.
