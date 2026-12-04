---
status: offen
projekt: arcade
prio: 2
sprint: 3
stufe: 2
schaetzung: 3
von: mensch
erstellt: 2026-12-04
---
## Ziel
Schlange: Die Schlange nimmt die Wunschrichtung an, kann sich aber nicht auf der Stelle umdrehen.

## Schritte
Datei: `games/schlange/src/logic.js` · Funktion: `turn(dir, wanted)` · Erwartete Werte stehen in `games/schlange/test/k113-sg-turn.test.js` (nur lesen).
1. Ersetze in `turn` die Zeile `throw new Error('TODO k113');` durch eine Umsetzung dieser Regeln:
   - `dir` und `wanted` sind Richtungen der Form `{ x, y }` (je -1, 0 oder 1); `wanted` kann auch `null` sein.
   - Ist `wanted` `null` oder genau die Gegenrichtung von `dir`, bleibt das Ergebnis `dir`.
   - Sonst ist das Ergebnis `wanted`.
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/schlange/test/k113-sg-turn.test.js`

## Ergebnis
-
