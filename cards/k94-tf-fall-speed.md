---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 2
schaetzung: 3
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Mit jeder Stufe fallen die Tropfen schneller.

## Schritte
Datei: `games/tropfenfang/src/physics.js` · Funktion: `fallSpeed(level)` · Erwartete Werte stehen in `games/tropfenfang/test/k94-tf-fall-speed.test.js` (nur lesen).
1. Ersetze in `fallSpeed` die Zeile `throw new Error('TODO k94');` durch eine Umsetzung dieser Regeln:
   - Stufe 1 fällt mit FALL_BASE Pixel pro Sekunde.
   - Jede weitere Stufe ist um FALL_STEP schneller.
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/tropfenfang/test/k94-tf-fall-speed.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
