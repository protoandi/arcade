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
Tropfenfang: Auf höheren Stufen erscheinen Tropfen in kürzerem Abstand, aber nie schneller als SPAWN_MIN.

## Schritte
Datei: `games/tropfenfang/src/physics.js` · Funktion: `spawnInterval(level)` · Erwartete Werte stehen in `games/tropfenfang/test/k96-tf-spawn-interval.test.js` (nur lesen).
1. Lies den Test und den Kommentar über `spawnInterval`. Leite die Regeln daraus ab.
2. Ersetze in `spawnInterval` die Zeile `throw new Error('TODO k96');` durch deine Umsetzung. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Keine Sonderfälle nur für Testwerte.

## Test
`node --test games/tropfenfang/test/k96-tf-spawn-interval.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
