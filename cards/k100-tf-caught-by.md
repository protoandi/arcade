---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 3
schaetzung: 5
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Ein Tropfen gilt als gefangen, wenn er den Eimer berührt: seine Mitte liegt zwischen linker und rechter Eimerkante, und er reicht in die Höhe des Eimers.

## Schritte
Datei: `games/tropfenfang/src/physics.js` · Funktion: `caughtBy(drop, bucket)` · Erwartete Werte stehen in `games/tropfenfang/test/k100-tf-caught-by.test.js` (nur lesen).
1. Lies den Test und den Kommentar über `caughtBy`. Leite die Regeln daraus ab.
2. Ersetze in `caughtBy` die Zeile `throw new Error('TODO k100');` durch deine Umsetzung. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Keine Sonderfälle nur für Testwerte.

## Test
`node --test games/tropfenfang/test/k100-tf-caught-by.test.js`

## Ergebnis
- Nacht 2026-12-03: Stufe 3, Test rot (Exit 1):   AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
- Nacht 2026-12-03: Stufe 3, Zeitlimit 900s überschritten
- Nacht 2026-12-04: Stufe 3, Zeitlimit 900s überschritten
- Nacht 2026-12-04: Stufe 3, Test rot (Exit 1):   AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
