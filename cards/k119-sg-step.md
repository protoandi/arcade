---
status: offen
projekt: arcade
prio: 2
sprint: 3
stufe: 3
schaetzung: 5
von: mensch
erstellt: 2026-12-04
---
## Ziel
Schlange: Ein Spielschritt sammelt die Zeit und bewegt die Schlange erst, wenn der Takt für die aktuelle Punktzahl abgelaufen ist; nach Spielende ändert sich nichts mehr.

## Schritte
Datei: `games/schlange/src/game.js` · Funktion: `step(state, wanted, dt, rand)` · Erwartete Werte stehen in `games/schlange/test/k119-sg-step.test.js` (nur lesen).
1. Lies den Test und den Kommentar über `step`. Leite die Regeln daraus ab.
2. Ersetze in `step` die Zeile `throw new Error('TODO k119');` durch deine Umsetzung. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Keine Sonderfälle nur für Testwerte.
3. Nutze `stepInterval` (Karte 114) und `tick` (Karte 117), nicht neu schreiben.

## Test
`node --test games/schlange/test/k119-sg-step.test.js`

## Ergebnis
-
