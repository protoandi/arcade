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
Labyrinth-Jagd: Die Karte wird in Wände, Punkte, Pillen und Startplätze zerlegt.

## Schritte
Datei: `games/labyrinth/src/maze.js` · Funktion: `parseMap(lines)` · Erwartete Werte stehen in `games/labyrinth/test/k65-lj-parse-map.test.js` (nur lesen).
1. Ersetze in `parseMap` nur die Zeile `throw new Error('TODO k65');` durch:
```js
  const m = { w: lines[0].length, h: lines.length, walls: [], dots: [], pills: [], start: null, homes: [] };
  lines.forEach((line, y) => {
    m.walls.push([...line].map((c) => c === '#'));
    [...line].forEach((c, x) => {
      if (c === '.') m.dots.push(x + ',' + y);
      if (c === 'o') m.pills.push(x + ',' + y);
      if (c === 'P') m.start = { x, y };
      if (c === 'J') m.homes.push({ x, y });
    });
  });
  return m;
```

## Test
`node --test games/labyrinth/test/k65-lj-parse-map.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 84a8b69, 59s – Die Funktion `parseMap` in `maze.js` wurde ersetzt. Sie parset jetzt die Karte in Wände, Punkte, Pillen, Start-Position und Jäger-Positionen.
