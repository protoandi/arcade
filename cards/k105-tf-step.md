---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 3
schaetzung: 8
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Ein Spielschritt bewegt den Eimer, lässt nach der Stufentaktung einen Tropfen erscheinen, lässt alle Tropfen fallen, wertet sie aus und beendet das Spiel bei 0 Leben; nach Spielende ändert sich nichts mehr.

## Schritte
Datei: `games/tropfenfang/src/game.js` · Funktion: `step(state, dir, dt, rand)` · Erwartete Werte stehen in `games/tropfenfang/test/k105-tf-step.test.js` (nur lesen).
1. Lies den Test und den Kommentar über `step`. Leite die Regeln daraus ab.
2. Ersetze in `step` die Zeile `throw new Error('TODO k105');` durch deine Umsetzung. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Keine Sonderfälle nur für Testwerte.
3. Nutze die fertigen Funktionen aus physics.js und state.js (Karten 92–103), nicht neu schreiben.

## Test
`node --test games/tropfenfang/test/k105-tf-step.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
