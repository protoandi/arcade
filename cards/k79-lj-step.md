---
status: getestet
projekt: arcade
prio: 2
sprint: 1
schaetzung: 7
von: mensch
erstellt: 2026-11-27
---
## Ziel
Labyrinth-Jagd: Ein Spielschritt bewegt Spieler und Jäger und wertet alles aus.

## Schritte
Datei: `games/labyrinth/src/game.js` · Funktion: `step(state, dt, rand)` · Erwartete Werte stehen in `games/labyrinth/test/k79-lj-step.test.js` (nur lesen).
1. Ersetze in `step` nur die Zeile `throw new Error('TODO k79');` durch:
```js
  if (state.over || state.won) return state;
  let s = { ...state, time: state.time + dt, pTimer: state.pTimer + dt, hTimer: state.hTimer + dt, scared: Math.max(0, state.scared - dt) };
  if (s.pTimer >= PLAYER_EVERY) {
    s = { ...s, pTimer: s.pTimer - PLAYER_EVERY, player: playerStep(s.maze, s.player) };
    s = collide(eat(s));
  }
  const every = hunterEvery(s.level, s.scared > 0);
  if (!s.over && s.hTimer >= every) {
    s = { ...s, hTimer: s.hTimer - every,
          hunters: s.hunters.map((h) => (s.time >= h.release ? hunterStep(s.maze, h, s.player, s.scared > 0, rand) : h)) };
    s = collide(s);
  }
  if (s.dots.length === 0 && s.pills.length === 0) s = { ...s, won: true };
  return s;
```
2. Nutze `playerStep`/`hunterStep` aus actors.js und `eat`, `collide`, `hunterEvery` (Karten 72–78).

## Test
`node --test games/labyrinth/test/k79-lj-step.test.js`

## Ergebnis
- Nacht 2026-12-01: Test rot (Exit 1):   Error: TODO k73
- Nacht 2026-12-01: getestet, Commit eba7040, 763s – Die `step`-Funktion in `games/labyrinth/src/game.js` wurde durch die vollständige Implementierung ersetzt, die Spieler- und Jägerbewegung, Fressen, Kollisionen und Gewinn-/Spielende-Bedingungen auswertet.
