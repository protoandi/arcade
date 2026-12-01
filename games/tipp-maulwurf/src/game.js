// game.js – Zustand, Spielschritt, Statistik und Menü für Tipp-Maulwurf. Abhängig: config.js, level.js, moles.js, typing.js
import { LIVES, SPAWN_GAP } from './config.js';
import { levelParams } from './level.js';
import { spawnMole, tickMoles } from './moles.js';
import { missMole } from './typing.js';

// Neues Spiel mit Startstufe (1–5) und Modus 'arcade' oder 'uebung'
export function createState(stufe, mode) {
  return { stufe, mode, level: 1, moles: [], target: -1, correct: 0, errors: 0, chars: 0, score: 0, streak: 0,
           lives: LIVES, time: 0, spawnIn: 0.5, over: false };
}

// Neuer Zustand nach dt Sekunden: Zeit läuft, abgelaufene Maulwürfe tauchen ab, neue tauchen auf
export function step(state, dt, rand) {
  if (state.over) return state;
  const p = levelParams(state.stufe, state.level);
  const t = tickMoles(state.moles, dt);
  let s = { ...state, moles: t.moles, time: state.time + dt, spawnIn: state.spawnIn - dt };
  for (const h of t.expired) s = missMole(s, h);
  if (!s.over && s.spawnIn <= 0) s = { ...s, moles: spawnMole(s.moles, rand, p), spawnIn: SPAWN_GAP };
  return s;
}

// Treffsicherheit in Prozent und Wörter pro Minute (5 Anschläge = 1 Wort)
export function stats(state) {
  const all = state.chars + state.errors;
  return { accuracy: all === 0 ? 100 : Math.round((100 * state.chars) / all),
           wpm: state.time < 1 ? 0 : Math.round(state.chars / 5 / (state.time / 60)) };
}

// Menü: 1–5 oder ↑/↓ wählt die Stufe, ←/→ wechselt den Modus
export function menuKey(menu, key) {
  if ('12345'.includes(key) && key.length === 1) return { ...menu, stufe: Number(key) };
  if (key === 'ArrowUp') return { ...menu, stufe: Math.min(5, menu.stufe + 1) };
  if (key === 'ArrowDown') return { ...menu, stufe: Math.max(1, menu.stufe - 1) };
  if (key === 'ArrowLeft' || key === 'ArrowRight') return { ...menu, mode: menu.mode === 'arcade' ? 'uebung' : 'arcade' };
  return menu;
}
