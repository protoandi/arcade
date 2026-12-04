// state.js – Spielzustand von Tropfenfang und Auswertung der Tropfen. Einfache JSON-fähige Objekte. Abhängig: config.js, physics.js
import { W, BUCKET_W, LIVES, GOLD_POINTS } from './config.js';
import { caughtBy, missed } from './physics.js';

// Neuer Zustand: Eimer in der Mitte, keine Tropfen, volle Leben
// @karte 12 2 create-state | Der Startzustand hat Eimer, Punkte, Leben und Zähler.
// @stufe 1
export function createState() {
  return { bucket: { x: (W - BUCKET_W) / 2 }, drops: [], score: 0, lives: LIVES, caught: 0, timer: 0, over: false };
}

// Gefangene und verpasste Tropfen auswerten, übrige bleiben
// @karte 13 6 resolve-drops | Gefangene und verpasste Tropfen werden ausgewertet: gefangenes Wasser gibt 1 Punkt, Gold GOLD_POINTS (beides zählt als gefangen), gefangenes Gift kostet ein Leben; verpasstes Wasser oder Gold kostet ein Leben, verpasstes Gift nichts; gefangene und verpasste Tropfen verschwinden.
// @stufe 3
export function resolveDrops(state) {
  let { score, lives, caught } = state;
  const drops = [];
  for (const d of state.drops) {
    if (caughtBy(d, state.bucket)) {
      if (d.kind === 'poison') lives--;
      else { caught++; score += d.kind === 'gold' ? GOLD_POINTS : 1; }
    } else if (missed(d)) {
      if (d.kind !== 'poison') lives--;
    } else {
      drops.push(d);
    }
  }
  return { ...state, drops, score, lives, caught };
}
