---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 3
von: mensch
erstellt: 2026-11-27
---
## Ziel
Flatterflug: Röhren ziehen nach links und verschwinden am Rand.

## Schritte
Datei: `games/flatterflug/src/physics.js` · Funktion: `movePipes(pipes, dt)` · Erwartete Werte stehen in `games/flatterflug/test/k06-ff-move-pipes.test.js` (nur lesen).
1. Ersetze in `movePipes` nur die Zeile `throw new Error('TODO k06');` durch:
```js
  return pipes.map((p) => ({ ...p, x: p.x - PIPE_SPEED * dt })).filter((p) => p.x + PIPE_W > 0);
```

## Test
`node --test games/flatterflug/test/k06-ff-move-pipes.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit bd36ab5, 56s – Die `movePipes`-Funktion in `games/flatterflug/src/physics.js` wurde ersetzt. Sie bewegt jetzt alle Röhren um `PIPE_SPEED * dt` nach links und filtert solche aus, die den linken Rand überschritten haben.
