// game.js – Zustand und Regeln von Labyrinth-Jagd: fressen, Zusammenstoß, Tempo, Spielschritt. Abhängig: config.js, maze.js, actors.js
import { PLAYER_EVERY, HUNTER_EVERY, SCARED_TIME, LIVES } from './config.js';
import { MAP, parseMap } from './maze.js';
import { playerStep, hunterStep } from './actors.js';

// Neues Level: volle Karte, Spieler und 3 Jäger am Start (Jäger i startet nach i·3 s, irrt mit 0 / 0,3 / 0,6)
export function createState(level = 1, score = 0, lives = LIVES) {
  const maze = parseMap(MAP);
  return { maze, dots: maze.dots, pills: maze.pills, player: { ...maze.start, dir: null, next: null },
           hunters: maze.homes.map((h, i) => ({ x: h.x, y: h.y, home: h, wander: [0, 0.3, 0.6][i], release: i * 3 })),
           score, lives, level, scared: 0, time: 0, pTimer: 0, hTimer: 0, won: false, over: false };
}

// Spieler und Jäger zurück auf ihre Startplätze, Schritt-Uhren auf 0
export function resetActors(state) {
  return { ...state, player: { ...state.maze.start, dir: null, next: null },
           hunters: state.hunters.map((h) => ({ ...h, x: h.home.x, y: h.home.y })), pTimer: 0, hTimer: 0 };
}

// Punkt (+10) oder Kraftpille (+50, Jäger verängstigt) auf dem Spielerfeld fressen
export function eat(state) {
  const k = state.player.x + ',' + state.player.y;
  if (state.dots.includes(k)) return { ...state, dots: state.dots.filter((d) => d !== k), score: state.score + 10 };
  if (state.pills.includes(k)) return { ...state, pills: state.pills.filter((d) => d !== k), score: state.score + 50, scared: SCARED_TIME };
  return state;
}

// Jäger auf dem Spielerfeld: verängstigt → zurück nach Hause, +200 je Jäger; sonst Leben weg und Neustart der Figuren
export function collide(state) {
  const p = state.player;
  const hit = (h) => h.x === p.x && h.y === p.y;
  const n = state.hunters.filter(hit).length;
  if (n === 0) return state;
  if (state.scared > 0) {
    return { ...state, score: state.score + 200 * n, hunters: state.hunters.map((h) => (hit(h) ? { ...h, x: h.home.x, y: h.home.y } : h)) };
  }
  const lives = state.lives - 1;
  return { ...resetActors(state), lives, over: lives <= 0 };
}

// Sekunden je Jägerschritt: jedes Level 10 % schneller (höchstens 0,1 s), verängstigt halb so schnell
export function hunterEvery(level, scared) {
  return Math.max(0.1, HUNTER_EVERY * 0.9 ** (level - 1)) * (scared ? 2 : 1);
}

// Neuer Zustand nach dt Sekunden
export function step(state, dt, rand) {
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
}

// Gewünschte Richtung merken (wird beim nächsten freien Abzweig genommen)
export function setDir(state, dir) {
  return { ...state, player: { ...state.player, next: dir } };
}

// Leertaste: nach Spielende neu, nach geschafftem Level das nächste (Punkte und Leben bleiben)
export function press(state) {
  if (state.over) return createState();
  if (state.won) return createState(state.level + 1, state.score, state.lives);
  return state;
}
