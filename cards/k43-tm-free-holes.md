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
Tipp-Maulwurf: Freie Löcher werden gefunden.

## Schritte
Datei: `games/tipp-maulwurf/src/moles.js` · Funktion: `freeHoles(moles)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k43-tm-free-holes.test.js` (nur lesen).
1. Ersetze in `freeHoles` nur die Zeile `throw new Error('TODO k43');` durch:
```js
  return [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((h) => !moles.some((m) => m.hole === h));
```

## Test
`node --test games/tipp-maulwurf/test/k43-tm-free-holes.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit ccf9e0c, 43s – Die Funktion `freeHoles` in `moles.js` wurde ersetzt — sie gibt nun alle Löcher 0–8 zurück, die nicht von einem Maulwurf besetzt sind.
