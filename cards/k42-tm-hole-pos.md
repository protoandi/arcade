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
Tipp-Maulwurf: Jedes der 9 Löcher hat seinen Platz.

## Schritte
Datei: `games/tipp-maulwurf/src/moles.js` · Funktion: `holePos(hole)` · Erwartete Werte stehen in `games/tipp-maulwurf/test/k42-tm-hole-pos.test.js` (nur lesen).
1. Ersetze in `holePos` nur die Zeile `throw new Error('TODO k42');` durch:
```js
  return { x: FIELD_X + (hole % 3) * (HOLE_W + GAP_X), y: FIELD_Y + Math.floor(hole / 3) * (HOLE_H + GAP_Y) };
```

## Test
`node --test games/tipp-maulwurf/test/k42-tm-hole-pos.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 943473e, 48s – Ich habe in `holePos` die TODO-Zeile durch die Berechnung der Lochpositionen im 3×3-Raster ersetzt, basierend auf FIELD_X, FIELD_Y, HOLE_W, HOLE_H, GAP_X und GAP_Y.
