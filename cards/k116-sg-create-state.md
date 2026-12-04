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
Schlange: Der Startzustand hat Schlange, Richtung, Futter, Punkte und Zähler.

## Schritte
Datei: `games/schlange/src/state.js` · Funktion: `createState()` · Erwartete Werte stehen in `games/schlange/test/k116-sg-create-state.test.js` (nur lesen).
1. Ersetze in `createState` die Zeile `throw new Error('TODO k116');` durch eine Umsetzung dieser Regeln:
   - Die Schlange hat START_LEN Felder in einer Reihe; der Kopf steht bei x = COLS / 2, y = ROWS / 2, die weiteren Felder links davon (x jeweils um 1 kleiner), Kopf zuerst.
   - `dir` ist `{ x: 1, y: 0 }` (nach rechts), `food` ist `{ x: 12, y: 8 }`.
   - `score` 0, `timer` 0, `over` false.
   - Gib jedes Mal ein neues Objekt zurück.
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/schlange/test/k116-sg-create-state.test.js`

## Ergebnis
-
