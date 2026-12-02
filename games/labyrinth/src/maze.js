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
  throw new Error('TODO k65');
}

// true für Wand oder außerhalb der Karte
export function isWall(maze, x, y) {
  throw new Error('TODO k66');
}

// Freie Nachbarfelder in der Reihenfolge oben, links, unten, rechts
export function neighbors(maze, pos) {
  throw new Error('TODO k67');
}

// Ein Feld in Richtung dir; Wand oder keine Richtung → stehen bleiben
export function tryMove(maze, pos, dir) {
  throw new Error('TODO k68');
}

// Breitensuche: erstes Feld auf dem kürzesten Weg von from nach to (sonst from)
export function bfsNextStep(maze, from, to) {
  throw new Error('TODO k69');
}

// Flucht: Nachbarfeld mit dem größten Abstand (|dx| + |dy|) zur Bedrohung
export function fleeStep(maze, from, threat) {
  throw new Error('TODO k70');
}
