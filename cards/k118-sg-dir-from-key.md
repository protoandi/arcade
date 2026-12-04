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
Schlange: Pfeiltasten und WASD ergeben eine Richtung, andere Tasten nicht.

## Schritte
Datei: `games/schlange/src/game.js` · Funktion: `dirFromKey(key)` · Erwartete Werte stehen in `games/schlange/test/k118-sg-dir-from-key.test.js` (nur lesen).
1. Ersetze in `dirFromKey` die Zeile `throw new Error('TODO k118');` durch eine Umsetzung dieser Regeln:
   - Ergebnis ist ein Objekt `{ x, y }`; y wächst nach unten.
   - Hoch: 'ArrowUp' oder 'w' ergibt `{ x: 0, y: -1 }`; runter: 'ArrowDown' oder 's' ergibt `{ x: 0, y: 1 }`.
   - Links: 'ArrowLeft' oder 'a' ergibt `{ x: -1, y: 0 }`; rechts: 'ArrowRight' oder 'd' ergibt `{ x: 1, y: 0 }`.
   - Jede andere Taste ergibt `null`.
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/schlange/test/k118-sg-dir-from-key.test.js`

## Ergebnis
-
