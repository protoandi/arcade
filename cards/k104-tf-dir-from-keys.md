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
Tropfenfang: Gedrückte Tasten ergeben die Eimerrichtung.

## Schritte
Datei: `games/tropfenfang/src/game.js` · Funktion: `dirFromKeys(keys)` · Erwartete Werte stehen in `games/tropfenfang/test/k104-tf-dir-from-keys.test.js` (nur lesen).
1. Ersetze in `dirFromKeys` die Zeile `throw new Error('TODO k104');` durch eine Umsetzung dieser Regeln:
   - `keys` ist ein Set mit `e.key`-Werten der gerade gedrückten Tasten.
   - Links sind 'ArrowLeft' und 'a', rechts sind 'ArrowRight' und 'd'.
   - Nur links gedrückt: -1. Nur rechts: 1. Beides oder nichts: 0.
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/tropfenfang/test/k104-tf-dir-from-keys.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
