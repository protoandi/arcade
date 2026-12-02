---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 6
von: mensch
erstellt: 2026-11-27
---
## Ziel
Flatterflug: Ein Spielschritt verbindet Vogel, Röhren und Punkte.

## Schritte
Datei: `games/flatterflug/src/game.js` · Funktion: `step(state, dt, rand)` · Erwartete Werte stehen in `games/flatterflug/test/k10-ff-step.test.js` (nur lesen).
1. Ersetze in `step` nur die Zeile `throw new Error('TODO k10');` durch:
```js
  if (!state.started || state.over) return state;
  const bird = applyGravity(state.bird, dt);
  let pipes = movePipes(state.pipes, dt);
  let timer = state.timer + dt;
  if (timer >= PIPE_EVERY) { timer -= PIPE_EVERY; pipes = [...pipes, spawnPipe(rand)]; }
  const c = countPassed(pipes);
  const over = hitsBounds(bird) || c.pipes.some((p) => hitsPipe(bird, p));
  return { ...state, bird, pipes: c.pipes, timer, score: state.score + c.gained, over };
```
2. Nutze die fertigen Funktionen aus physics.js (Karten 03–09), nicht neu schreiben.

## Test
`node --test games/flatterflug/test/k10-ff-step.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit 22f1294, 77s – Die `throw new Error('TODO k10');` Zeile in `step()` wurde durch die vollständige Implementierung ersetzt: Prüft auf Start/Ende, wendet Schwerkraft an, bewegt Röhren, erzeugt neue Röhren bei PIPE_EVERY, zählt Punkte und prüft Kollision/Grenzverletzung.
