---
status: getestet
projekt: arcade
prio: 2
sprint: 2
stufe: 2
schaetzung: 3
von: mensch
erstellt: 2026-12-02
---
## Ziel
Tropfenfang: Der Eimer fährt mit Tastenrichtung und bleibt im Bild.

## Schritte
Datei: `games/tropfenfang/src/physics.js` · Funktion: `moveBucket(bucket, dir, dt)` · Erwartete Werte stehen in `games/tropfenfang/test/k93-tf-move-bucket.test.js` (nur lesen).
1. Ersetze in `moveBucket` die Zeile `throw new Error('TODO k93');` durch eine Umsetzung dieser Regeln:
   - Rückgabe ist ein neuer Eimer `{ ...bucket, x }`; der übergebene Eimer bleibt unverändert.
   - x = alte x + dir * BUCKET_SPEED * dt, dabei dir = -1, 0 oder 1.
   - x bleibt zwischen 0 und W - BUCKET_W (nutze `clamp`, Karte 92).
2. Die Konstanten stehen in `config.js` (nutzen, nicht neu definieren). Schreibe den Code selbst.

## Test
`node --test games/tropfenfang/test/k93-tf-move-bucket.test.js`

## Ergebnis
- 2026-12-04: von Hand umgesetzt (Claude), Test grün, Commit 762b298 auf worktree/pi
