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
Labyrinth-Jagd: Punkte und Kraftpillen werden gefressen.

## Schritte
Datei: `games/labyrinth/src/game.js` · Funktion: `eat(state)` · Erwartete Werte stehen in `games/labyrinth/test/k76-lj-eat.test.js` (nur lesen).
1. Ersetze in `eat` nur die Zeile `throw new Error('TODO k76');` durch:
```js
  const k = state.player.x + ',' + state.player.y;
  if (state.dots.includes(k)) return { ...state, dots: state.dots.filter((d) => d !== k), score: state.score + 10 };
  if (state.pills.includes(k)) return { ...state, pills: state.pills.filter((d) => d !== k), score: state.score + 50, scared: SCARED_TIME };
  return state;
```

## Test
`node --test games/labyrinth/test/k76-lj-eat.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit f105020, 64s – Die Funktion `eat` in `games/labyrinth/src/game.js` wurde implementiert. Sie prüft, ob sich der Spieler auf einem Punkt (+10 Punkte) oder einer Kraftpille (+50 Punkte, scared-Modus) befindet, entfernt das entsprechende Element und gibt den neuen Zustand zurück. Steht nichts zum Fressen, wird der Zustand unverändert zurückgegeben.
