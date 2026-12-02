---
status: offen
projekt: arcade
prio: 2
sprint: 2
stufe: 3
schaetzung: 6
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Gefangene und verpasste Tropfen werden ausgewertet: gefangenes Wasser gibt 1 Punkt, Gold GOLD_POINTS (beides zählt als gefangen), gefangenes Gift kostet ein Leben; verpasstes Wasser oder Gold kostet ein Leben, verpasstes Gift nichts; gefangene und verpasste Tropfen verschwinden.

## Schritte
Datei: `games/tropfenfang/src/state.js` · Funktion: `resolveDrops(state)` · Erwartete Werte stehen in `games/tropfenfang/test/k103-tf-resolve-drops.test.js` (nur lesen).
1. Lies den Test und den Kommentar über `resolveDrops`. Leite die Regeln daraus ab.
2. Ersetze in `resolveDrops` die Zeile `throw new Error('TODO k103');` durch deine Umsetzung. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Keine Sonderfälle nur für Testwerte.

## Test
`node --test games/tropfenfang/test/k103-tf-resolve-drops.test.js`

## Ergebnis
-
