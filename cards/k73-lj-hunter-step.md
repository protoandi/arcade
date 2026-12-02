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
Labyrinth-Jagd: Jäger verfolgen den Spieler, irren umher oder fliehen.

## Schritte
Datei: `games/labyrinth/src/actors.js` · Funktion: `hunterStep(maze, hunter, player, scared, rand)` · Erwartete Werte stehen in `games/labyrinth/test/k73-lj-hunter-step.test.js` (nur lesen).
1. Ersetze in `hunterStep` nur die Zeile `throw new Error('TODO k73');` durch:
```js
  let pos;
  if (scared) pos = fleeStep(maze, hunter, player);
  else if (rand() < hunter.wander) {
    const ns = neighbors(maze, hunter);
    pos = ns.length ? ns[Math.floor(rand() * ns.length)] : hunter;
  } else pos = bfsNextStep(maze, hunter, player);
  return { ...hunter, x: pos.x, y: pos.y };
```
2. Nutze `neighbors`, `bfsNextStep`, `fleeStep` aus maze.js (Karten 67, 69, 70).

## Test
`node --test games/labyrinth/test/k73-lj-hunter-step.test.js`

## Ergebnis
- Nacht 2026-12-01: Test rot (Exit 1):   Error: TODO k69
- Nacht 2026-12-01: getestet, Commit 30c34d6, 131s – Die `hunterStep`-Funktion wurde implementiert – Jäger flieht wenn scared, irrt mit Wahrscheinlichkeit wander umher, oder folgt dem Spieler per BFS. Import für DIRS war bereits vorhanden.
