// maze.js – Labyrinth: Karte einlesen, Wände, Nachbarn, Bewegung, Wegsuche. Abhängig: config.js
import { DIRS } from './config.js';

// Karte: # Wand, . Punkt, o Kraftpille, P Start Spieler, J Start Jäger, Leerzeichen frei
export const MAP = [
  '#####################',
  '#.........#.........#',
  '#.###.###.#.###.###.#',
  '#o###.###.#.###.###o#',
  '#...................#',
  '#.###.#.#####.#.###.#',
  '#.....#.......#.....#',
  '#####.#### ####.#####',
  '#.......#JJJ#.......#',
  '#.###.#.#####.#.###.#',
  '#o..#.....P.....#..o#',
  '###.#.#.#####.#.#.###',
  '#.....#...#...#.....#',
  '#.#######.#.#######.#',
  '#...................#',
  '#####################',
];

// Karte in Wände (true/false je Feld), Punkte und Pillen ("x,y"), Start und Jäger-Starts zerlegen
export function parseMap(lines) {
  const m = { w: lines[0].length, h: lines.length, walls: [], dots: [], pills: [], start: null, homes: [] };
  lines.forEach((line, y) => {
    m.walls.push([...line].map((c) => c === '#'));
    [...line].forEach((c, x) => {
      if (c === '.') m.dots.push(x + ',' + y);
      if (c === 'o') m.pills.push(x + ',' + y);
      if (c === 'P') m.start = { x, y };
      if (c === 'J') m.homes.push({ x, y });
    });
  });
  return m;
}

// true für Wand oder außerhalb der Karte
export function isWall(maze, x, y) {
  return x < 0 || y < 0 || x >= maze.w || y >= maze.h || maze.walls[y][x];
}

// Freie Nachbarfelder in der Reihenfolge oben, links, unten, rechts
export function neighbors(maze, pos) {
  return Object.keys(DIRS)
    .map((d) => ({ x: pos.x + DIRS[d][0], y: pos.y + DIRS[d][1], dir: d }))
    .filter((p) => !isWall(maze, p.x, p.y));
}

// Ein Feld in Richtung dir; Wand oder keine Richtung → stehen bleiben
export function tryMove(maze, pos, dir) {
  if (!dir) return pos;
  const x = pos.x + DIRS[dir][0], y = pos.y + DIRS[dir][1];
  return isWall(maze, x, y) ? pos : { ...pos, x, y };
}

// Breitensuche: erstes Feld auf dem kürzesten Weg von from nach to (sonst from)
export function bfsNextStep(maze, from, to) {
  const key = (p) => p.x + ',' + p.y;
  const prev = new Map([[key(from), null]]);
  const queue = [from];
  while (queue.length) {
    const c = queue.shift();
    if (key(c) === key(to)) break;
    for (const n of neighbors(maze, c)) {
      if (!prev.has(key(n))) { prev.set(key(n), c); queue.push(n); }
    }
  }
  if (key(to) === key(from) || !prev.has(key(to))) return { x: from.x, y: from.y };
  let c = to;
  while (prev.get(key(c)) !== from) c = prev.get(key(c));
  return { x: c.x, y: c.y };
}

// Flucht: Nachbarfeld mit dem größten Abstand (|dx| + |dy|) zur Bedrohung
export function fleeStep(maze, from, threat) {
  const ns = neighbors(maze, from);
  if (!ns.length) return { x: from.x, y: from.y };
  const dist = (p) => Math.abs(p.x - threat.x) + Math.abs(p.y - threat.y);
  let best = ns[0];
  for (const n of ns) if (dist(n) > dist(best)) best = n;
  return { x: best.x, y: best.y };
}
