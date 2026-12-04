---
status: offen
projekt: arcade
prio: 2
sprint: 3
stufe: 3
schaetzung: 8
von: mensch
erstellt: 2026-12-04
---
## Ziel
Schlange: Die Schlange dreht sich nach Wunsch und rückt ein Feld vor; Futter lässt sie wachsen und bringt einen Punkt, Wand oder eigener Körper beenden das Spiel.

## Schritte
Datei: `games/schlange/src/state.js` · Funktion: `tick(state, wanted, rand)` · Erwartete Werte stehen in `games/schlange/test/k117-sg-tick.test.js` (nur lesen).
1. Lies den Test und den Kommentar über `tick`. Leite die Regeln daraus ab.
2. Ersetze in `tick` die Zeile `throw new Error('TODO k117');` durch deine Umsetzung. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Keine Sonderfälle nur für Testwerte.
3. Nutze `turn`, `nextHead`, `hitsWall` und `placeFood` aus logic.js (Karten 113, 111, 112, 115), nicht neu schreiben.

## Test
`node --test games/schlange/test/k117-sg-tick.test.js`

## Ergebnis
-
