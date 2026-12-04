// state.js – Spielzustand von Tropfenfang und Auswertung der Tropfen. Einfache JSON-fähige Objekte. Abhängig: config.js, physics.js
import { W, BUCKET_W, LIVES, GOLD_POINTS, BUCKET_Y, BUCKET_H } from './config.js';
import { caughtBy, missed } from './physics.js';

// Neuer Zustand: Eimer in der Mitte, keine Tropfen, volle Leben
export function createState() {
  return {
    drops: [],
    score: 0,
    caught: 0,
    lives: LIVES,
    bucket: { x: W / 2 - BUCKET_W / 2 },
  };
}

// Gefangene und verpasste Tropfen auswerten, übrige bleiben
export function resolveDrops(state) {
  const bucket = state.bucket ?? { x: W / 2 - BUCKET_W / 2 };
  let scoreDelta = 0;
  let caughtDelta = 0;
  let livesDelta = 0;
  const remaining = [];

  for (const drop of state.drops) {
    if (caughtBy(drop, bucket)) {
      // gefangen
      if (drop.kind === 'water') {
        scoreDelta += 1;
        caughtDelta += 1;
      } else if (drop.kind === 'gold') {
        scoreDelta += GOLD_POINTS;
        caughtDelta += 1;
      } else {
        // gift: Leben verlieren, zählt nicht als gefangen
        livesDelta -= 1;
      }
    } else if (missed(drop)) {
      // verpasst
      if (drop.kind === 'poison') {
        // nichts
      } else {
        livesDelta -= 1;
      }
    } else {
      // noch in der Luft, bleibt erhalten
      remaining.push(drop);
    }
  }

  return {
    ...state,
    score: state.score + scoreDelta,
    caught: state.caught + caughtDelta,
    lives: state.lives + livesDelta,
    bucket,
    drops: remaining,
  };
}
