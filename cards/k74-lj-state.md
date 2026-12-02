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
Labyrinth-Jagd: `createState` liefert den Zustand für ein Level.

## Schritte
Datei: `games/labyrinth/src/game.js` · Funktion: `createState(level = 1, score = 0, lives = LIVES)` · Erwartete Werte stehen in `games/labyrinth/test/k74-lj-state.test.js` (nur lesen).
1. Ersetze in `createState` nur die Zeile `throw new Error('TODO k74');` durch:
```js
  const maze = parseMap(MAP);
  return { maze, dots: maze.dots, pills: maze.pills, player: { ...maze.start, dir: null, next: null },
           hunters: maze.homes.map((h, i) => ({ x: h.x, y: h.y, home: h, wander: [0, 0.3, 0.6][i], release: i * 3 })),
           score, lives, level, scared: 0, time: 0, pTimer: 0, hTimer: 0, won: false, over: false };
```
2. Nutze `parseMap` und `MAP` aus maze.js (Karte 65).

## Test
`node --test games/labyrinth/test/k74-lj-state.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit ed9e588, 97s – Die `throw new Error('TODO k74')`-Zeile in `createState` wurde durch die Implementierung ersetzt, die `parseMap(MAP)` nutzt, um maze, dots, pills, player und hunters initialisiert.
