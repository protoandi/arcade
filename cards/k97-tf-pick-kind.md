---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 3
schaetzung: 4
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Aus einer Zufallszahl wird die Tropfenart: die kleinsten Werte sind giftig, danach golden, der Rest Wasser (Anteile aus config.js).

## Schritte
Datei: `games/tropfenfang/src/physics.js` · Funktion: `pickKind(r)` · Erwartete Werte stehen in `games/tropfenfang/test/k97-tf-pick-kind.test.js` (nur lesen).
1. Lies den Test und den Kommentar über `pickKind`. Leite die Regeln daraus ab.
2. Ersetze in `pickKind` die Zeile `throw new Error('TODO k97');` durch deine Umsetzung. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Keine Sonderfälle nur für Testwerte.

## Test
`node --test games/tropfenfang/test/k97-tf-pick-kind.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
