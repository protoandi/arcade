---
status: offen
projekt: arcade
prio: 2
sprint: 3
stufe: 2
schaetzung: 4
von: mensch
erstellt: 2026-12-04
---
## Ziel
Schlange: Das Futter erscheint auf einem freien Feld, das eine Zufallszahl bestimmt.

## Schritte
Datei: `games/schlange/src/logic.js` · Funktion: `placeFood(snake, r)` · Erwartete Werte stehen in `games/schlange/test/k115-sg-place-food.test.js` (nur lesen).
1. Ersetze in `placeFood` die Zeile `throw new Error('TODO k115');` durch eine Umsetzung dieser Regeln:
   - Sammle alle Felder `{ x, y }` des Spielfelds (COLS × ROWS), die nicht zur Schlange gehören; Reihenfolge: Zeile für Zeile, also y außen, x innen, jeweils von 0 aufwärts.
   - `snake` ist ein Array von `{ x, y }`.
   - Ergebnis ist das freie Feld mit dem Index `Math.floor(r * Anzahl_freier_Felder)`.
   - Ist kein Feld frei, ist das Ergebnis `null`.
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/schlange/test/k115-sg-place-food.test.js`

## Ergebnis
-
