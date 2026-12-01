// game.js – Spielschritt und Tastendruck für Flatterflug. Abhängig: config.js, state.js, physics.js
import { PIPE_EVERY } from './config.js';
import { createState } from './state.js';
import { applyGravity, flap, spawnPipe, movePipes, hitsPipe, hitsBounds, countPassed } from './physics.js';

// Neuer Zustand nach dt Sekunden; rand liefert Zufallszahlen in [0, 1)
export function step(state, dt, rand) {
  if (!state.started || state.over) return state;
  const bird = applyGravity(state.bird, dt);
  let pipes = movePipes(state.pipes, dt);
  let timer = state.timer + dt;
  if (timer >= PIPE_EVERY) { timer -= PIPE_EVERY; pipes = [...pipes, spawnPipe(rand)]; }
  const c = countPassed(pipes);
  const over = hitsBounds(bird) || c.pipes.some((p) => hitsPipe(bird, p));
  return { ...state, bird, pipes: c.pipes, timer, score: state.score + c.gained, over };
}

// Taste/Klick: nach Spielende neu, sonst starten und flattern
export function press(state) {
  if (state.over) return createState();
  return { ...state, started: true, bird: flap(state.bird) };
}
