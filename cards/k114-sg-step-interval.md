---
status: offen
projekt: arcade
prio: 2
sprint: 3
stufe: 2
schaetzung: 3
von: mensch
erstellt: 2026-12-04
---
## Ziel
Schlange: Mit jedem Punkt wird die Schlange schneller, aber nie schneller als das Minimum.

## Schritte
Datei: `games/schlange/src/logic.js` · Funktion: `stepInterval(score)` · Erwartete Werte stehen in `games/schlange/test/k114-sg-step-interval.test.js` (nur lesen).
1. Ersetze in `stepInterval` die Zeile `throw new Error('TODO k114');` durch eine Umsetzung dieser Regeln:
   - Bei 0 Punkten dauert ein Schritt STEP_BASE Sekunden.
   - Jeder Punkt verkürzt den Schritt um STEP_FASTER Sekunden.
   - Das Ergebnis ist nie kleiner als STEP_MIN.
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/schlange/test/k114-sg-step-interval.test.js`

## Ergebnis
-
