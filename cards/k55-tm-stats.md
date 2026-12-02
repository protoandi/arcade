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
Tipp-Maulwurf: Treffsicherheit und Tempo werden berechnet.

## Schritte
Datei: `games/tipp-maulwurf/src/game.js` · Funktion: `stats(state)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k55-tm-stats.test.js` (nur lesen).
1. Ersetze in `stats` nur die Zeile `throw new Error('TODO k55');` durch:
```js
  const all = state.chars + state.errors;
  return { accuracy: all === 0 ? 100 : Math.round((100 * state.chars) / all),
           wpm: state.time < 1 ? 0 : Math.round(state.chars / 5 / (state.time / 60)) };
```

## Test
`node --test games/tipp-maulwurf/test/k55-tm-stats.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 436f723, 83s – Die Funktion `stats` in `game.js` wurde ersetzt und berechnet nun Treffsaccuracy und WPM gemäß der Vorgabe.
