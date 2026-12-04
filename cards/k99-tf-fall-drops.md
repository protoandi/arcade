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
Tropfenfang: Tropfen fallen mit der Geschwindigkeit der aktuellen Stufe.

## Schritte
Datei: `games/tropfenfang/src/physics.js` · Funktion: `fallDrops(drops, level, dt)` · Erwartete Werte stehen in `games/tropfenfang/test/k99-tf-fall-drops.test.js` (nur lesen).
1. Ersetze in `fallDrops` die Zeile `throw new Error('TODO k99');` durch eine Umsetzung dieser Regeln:
   - Rückgabe ist eine neue Liste neuer Tropfen; die Eingabe bleibt unverändert.
   - Jeder Tropfen: y = y + fallSpeed(level) * dt (Karte 94); alle anderen Felder bleiben.
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/tropfenfang/test/k99-tf-fall-drops.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
