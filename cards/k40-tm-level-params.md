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
Tipp-Maulwurf: Startstufe und Level bestimmen Wortlänge, Zeit und Anzahl der Maulwürfe.

## Schritte
Datei: `games/tipp-maulwurf/src/level.js` · Funktion: `levelParams(stufe, level)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k40-tm-level-params.test.js` (nur lesen).
1. Ersetze in `levelParams` nur die Zeile `throw new Error('TODO k40');` durch:
```js
  const lvl = stufe + level - 1;
  return { lvl, minLen: Math.min(2 + lvl, 10), maxLen: Math.min(4 + lvl, 12),
           secPerChar: Math.max(0.3, 1 - 0.07 * lvl), maxMoles: Math.min(3, 1 + Math.floor((lvl - 1) / 3)) };
```

## Test
`node --test games/tipp-maulwurf/test/k40-tm-level-params.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 5477954, 56s – Die Funktion `levelParams` in `games/tipp-maulwurf/src/level.js` wurde implementiert – sie berechnet lvl, minLen, maxLen, secPerChar und maxMoles basierend auf stufe und level.
