---
status: offen
projekt: arcade
prio: 2
sprint: 3
stufe: 1
schaetzung: 2
von: mensch
erstellt: 2026-12-04
---
## Ziel
Schlange: Der Kopf rückt ein Feld in Blickrichtung weiter.

## Schritte
Datei: `games/schlange/src/logic.js` · Funktion: `nextHead(head, dir)` · Erwartete Werte stehen in `games/schlange/test/k111-sg-next-head.test.js` (nur lesen).
1. Ersetze in `nextHead` nur die Zeile `throw new Error('TODO k111');` durch:
```js
  return { x: head.x + dir.x, y: head.y + dir.y };
```

## Test
`node --test games/schlange/test/k111-sg-next-head.test.js`

## Ergebnis
-
