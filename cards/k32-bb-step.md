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
Blockbrecher: Ein Spielschritt verbindet Schläger, Ball, Steine und Leben.

## Schritte
Datei: `games/blockbrecher/src/game.js` · Funktion: `step(state, dir, dt)` · Erwartete Werte stehen in `games/blockbrecher/test/k32-bb-step.test.js` (nur lesen).
1. Ersetze in `step` nur die Zeile `throw new Error('TODO k32');` durch:
```js
  if (state.over) return state;
  const paddle = movePaddle(state.paddle, dir, dt);
  if (state.stuck) return { ...state, paddle, ball: followPaddle(state.ball, paddle) };
  let ball = bounceWalls(moveBall(state.ball, dt));
  if (ball.vy > 0 && overlap(ball, paddle)) ball = bounceOffPaddle(ball, paddle);
  const h = hitBrick(ball, state.bricks);
  ball = h.ball;
  let lives = state.lives, stuck = false;
  if (lostBall(ball)) { lives -= 1; stuck = true; ball = followPaddle(ball, paddle); }
  const won = bricksLeft(h.bricks) === 0;
  return { ...state, paddle, ball, bricks: h.bricks, score: state.score + h.points, lives, stuck, won, over: won || lives <= 0 };
```
2. Nutze die fertigen Funktionen aus physics.js und bricks.js (Karten 17–28), nicht neu schreiben.

## Test
`node --test games/blockbrecher/test/k32-bb-step.test.js`

## Ergebnis
- Nacht 2026-12-01: getestet, Commit bef8fdb, 101s – Die Funktion `step` in `game.js` wurde durch die implementierte Logik ersetzt, die Schlägerbewegung, Ballphysik, Steinabfrage und Lebensmanagement kombiniert.
