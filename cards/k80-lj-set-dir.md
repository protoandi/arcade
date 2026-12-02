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
Labyrinth-Jagd: Eine Richtungstaste wird vorgemerkt.

## Schritte
Datei: `games/labyrinth/src/game.js` · Funktion: `setDir(state, dir)` · Erwartete Werte stehen in `games/labyrinth/test/k80-lj-set-dir.test.js` (nur lesen).
1. Ersetze in `setDir` nur die Zeile `throw new Error('TODO k80');` durch:
```js
  return { ...state, player: { ...state.player, next: dir } };
```

## Test
`node --test games/labyrinth/test/k80-lj-set-dir.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 115d152, 61s – Die Zeile `throw new Error('TODO k80');` in `setDir` wurde durch die Rückgabe eines neuen Zustands ersetzt, der die Richtung `dir` als `next` im Spieler speichert.
