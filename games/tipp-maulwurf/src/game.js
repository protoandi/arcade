// game.js – Zustand, Spielschritt, Statistik und Menü für Tipp-Maulwurf. Abhängig: config.js, level.js, moles.js, typing.js
import { LIVES, SPAWN_GAP } from './config.js';
import { levelParams } from './level.js';
import { spawnMole, tickMoles } from './moles.js';
import { missMole } from './typing.js';

// Neues Spiel mit Startstufe (1–5) und Modus 'arcade' oder 'uebung'
export function createState(stufe, mode) {
  throw new Error('TODO k53');
}

// Neuer Zustand nach dt Sekunden: Zeit läuft, abgelaufene Maulwürfe tauchen ab, neue tauchen auf
export function step(state, dt, rand) {
  throw new Error('TODO k54');
}

// Treffsicherheit in Prozent und Wörter pro Minute (5 Anschläge = 1 Wort)
export function stats(state) {
  throw new Error('TODO k55');
}

// Menü: 1–5 oder ↑/↓ wählt die Stufe, ←/→ wechselt den Modus
export function menuKey(menu, key) {
  throw new Error('TODO k56');
}
