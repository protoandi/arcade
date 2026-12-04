---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 2
schaetzung: 4
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Neue Tropfen erscheinen oben an zufälliger Stelle mit zufälliger Art.

## Schritte
Datei: `games/tropfenfang/src/physics.js` · Funktion: `spawnDrop(rand)` · Erwartete Werte stehen in `games/tropfenfang/test/k98-tf-spawn-drop.test.js` (nur lesen).
1. Ersetze in `spawnDrop` die Zeile `throw new Error('TODO k98');` durch eine Umsetzung dieser Regeln:
   - Erst `rand()` für die Stelle: x = DROP_R + rand() * (W - 2 * DROP_R).
   - Dann `rand()` noch einmal für die Art: `pickKind(rand())` (Karte 97).
   - y = -DROP_R. Rückgabe `{ x, y, kind }`.
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/tropfenfang/test/k98-tf-spawn-drop.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
