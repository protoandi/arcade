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
Labyrinth-Jagd: Freie Nachbarfelder werden gefunden.

## Schritte
Datei: `games/labyrinth/src/maze.js` · Funktion: `neighbors(maze, pos)` · Erwartete Werte stehen in `games/labyrinth/test/k67-lj-neighbors.test.js` (nur lesen).
1. Ersetze in `neighbors` nur die Zeile `throw new Error('TODO k67');` durch:
```js
  return Object.keys(DIRS)
    .map((d) => ({ x: pos.x + DIRS[d][0], y: pos.y + DIRS[d][1], dir: d }))
    .filter((p) => !isWall(maze, p.x, p.y));
```
2. Nutze `isWall` (Karte 66) und `DIRS` aus config.js.

## Test
`node --test games/labyrinth/test/k67-lj-neighbors.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 802ddfb, 63s – In `maze.js` wurde die `neighbors`-Funktion ersetzt. Sie erzeugt nun für alle 4 Richtungen aus `DIRS` Nachbarkoordinaten und filtert mit `isWall` die unbeweglichen Felder heraus.
