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
  const turn = player.next !== null && !isWall(maze, player.x + DIRS[player.next][0], player.y + DIRS[player.next][1]);
  const dir = turn ? player.next : player.dir;
  return { ...tryMove(maze, player, dir), dir, next: turn ? null : player.next };
}

// Jägerschritt: verängstigt fliehen; sonst mit Wahrscheinlichkeit wander zufällig, sonst kürzester Weg zum Spieler
export function hunterStep(maze, hunter, player, scared, rand) {
  let pos;
  if (scared) pos = fleeStep(maze, hunter, player);
  else if (rand() < hunter.wander) {
    const ns = neighbors(maze, hunter);
    pos = ns.length ? ns[Math.floor(rand() * ns.length)] : hunter;
  } else pos = bfsNextStep(maze, hunter, player);
  return { ...hunter, x: pos.x, y: pos.y };
}
