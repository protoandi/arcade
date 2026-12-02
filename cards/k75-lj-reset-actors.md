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
Labyrinth-Jagd: Nach einem verlorenen Leben stehen alle wieder am Start.

## Schritte
Datei: `games/labyrinth/src/game.js` · Funktion: `resetActors(state)` · Erwartete Werte stehen in `games/labyrinth/test/k75-lj-reset-actors.test.js` (nur lesen).
1. Ersetze in `resetActors` nur die Zeile `throw new Error('TODO k75');` durch:
```js
  return { ...state, player: { ...state.maze.start, dir: null, next: null },
           hunters: state.hunters.map((h) => ({ ...h, x: h.home.x, y: h.home.y })), pTimer: 0, hTimer: 0 };
```

## Test
`node --test games/labyrinth/test/k75-lj-reset-actors.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit f9dcdf2, 50s – Die Zeile `throw new Error('TODO k75');` in `resetActors` wurde durch die vollständige Implementierung ersetzt, die Spieler und Jäger zurück auf ihre Startpositionen setzt und die Timer zurücksetzt.
