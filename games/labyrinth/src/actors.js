// actors.js – Spieler und Jäger: Tasten, Abbiegen, Verfolgen, Fliehen, Umherirren. Abhängig: config.js, maze.js
import { DIRS } from './config.js';
import { isWall, neighbors, tryMove, bfsNextStep, fleeStep } from './maze.js';

// Taste → Richtung ('up', 'down', 'left', 'right') oder null; Pfeile oder WASD
export function keyToDir(key) {
  const map = { ArrowUp: 'up', w: 'up', ArrowDown: 'down', s: 'down', ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right' };
  return map[key] ?? null;
}

// Spielerschritt: gewünschte Richtung next übernehmen, sobald dort frei ist, dann ein Feld weiter
export function playerStep(maze, player) {
  throw new Error('TODO k72');
}

// Jägerschritt: verängstigt fliehen; sonst mit Wahrscheinlichkeit wander zufällig, sonst kürzester Weg zum Spieler
export function hunterStep(maze, hunter, player, scared, rand) {
  throw new Error('TODO k73');
}
