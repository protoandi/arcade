---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 3
schaetzung: 3
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Ein Tropfen gilt als verpasst, sobald er unten vollständig aus dem Bild gefallen ist.

## Schritte
Datei: `games/tropfenfang/src/physics.js` · Funktion: `missed(drop)` · Erwartete Werte stehen in `games/tropfenfang/test/k101-tf-missed.test.js` (nur lesen).
1. Lies den Test und den Kommentar über `missed`. Leite die Regeln daraus ab.
2. Ersetze in `missed` die Zeile `throw new Error('TODO k101');` durch deine Umsetzung. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Keine Sonderfälle nur für Testwerte.

## Test
`node --test games/tropfenfang/test/k101-tf-missed.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
