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
Tropfenfang: Die Stufe steigt mit den gefangenen Tropfen.

## Schritte
Datei: `games/tropfenfang/src/physics.js` · Funktion: `levelFor(caught)` · Erwartete Werte stehen in `games/tropfenfang/test/k95-tf-level-for.test.js` (nur lesen).
1. Ersetze in `levelFor` die Zeile `throw new Error('TODO k95');` durch eine Umsetzung dieser Regeln:
   - Start ist Stufe 1.
   - Nach jeweils PER_LEVEL gefangenen Tropfen steigt die Stufe um 1 (bei 0 bis PER_LEVEL - 1 gefangenen ist es Stufe 1).
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/tropfenfang/test/k95-tf-level-for.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
