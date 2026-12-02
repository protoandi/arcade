---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 5
von: mensch
erstellt: 2026-11-27
---
## Ziel
Tipp-Maulwurf: Ein fertiges Wort gibt Punkte und zählt fürs Level.

## Schritte
Datei: `games/tipp-maulwurf/src/typing.js` · Funktion: `completeWord(state, hole)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k50-tm-complete-word.test.js` (nur lesen).
1. Ersetze in `completeWord` nur die Zeile `throw new Error('TODO k50');` durch:
```js
  const mole = state.moles.find((m) => m.hole === hole);
  const p = levelParams(state.stufe, state.level);
  const correct = state.correct + 1;
  return { ...state, moles: state.moles.filter((m) => m.hole !== hole), target: -1, correct,
           score: state.score + scoreFor(mole.word, p.lvl, state.streak), streak: state.streak + 1,
           level: 1 + Math.floor(correct / WORDS_PER_LEVEL) };
```
2. Nutze `levelParams` aus level.js (Karte 40) und `scoreFor` (Karte 48).

## Test
`node --test games/tipp-maulwurf/test/k50-tm-complete-word.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 1213073, 93s – Die `completeWord`-Funktion in `typing.js` wurde implementiert: Sie findet den Maulwurf am gegebenen Loch, berechnet Punkte mit `scoreFor` und `levelParams`, entfernt den Maulwurf, setzt `target` auf -1, erhöht `correct`, `streak` und `score`, und berechnet das neue Level basierend auf `WORDS_PER_LEVEL`.
