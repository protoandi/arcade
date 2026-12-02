---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 4
von: mensch
erstellt: 2026-11-27
---
## Ziel
Flatterflug: Zusammenstoß mit einer Röhre wird erkannt.

## Schritte
Datei: `games/flatterflug/src/physics.js` · Funktion: `hitsPipe(bird, pipe)` · Erwartete Werte stehen in `games/flatterflug/test/k07-ff-hits-pipe.test.js` (nur lesen).
1. Ersetze in `hitsPipe` nur die Zeile `throw new Error('TODO k07');` durch:
```js
  const inX = BIRD_X + BIRD_SIZE > pipe.x && BIRD_X < pipe.x + PIPE_W;
  return inX && (bird.y < pipe.gapY || bird.y + BIRD_SIZE > pipe.gapY + GAP);
```

## Test
`node --test games/flatterflug/test/k07-ff-hits-pipe.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 19486c3, 59s – Die Funktion `hitsPipe` in `games/flatterflug/src/physics.js` wurde implementiert. Sie prüft, ob der Vogel horizontal innerhalb der Röhre ist und ob er oben oder unten die Lücke verfehlt.
