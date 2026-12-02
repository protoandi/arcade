// game.js – Tasten und Spielschritt für Tropfenfang. Abhängig: state.js, physics.js
import { moveBucket, levelFor, spawnInterval, spawnDrop, fallDrops } from './physics.js';
import { resolveDrops } from './state.js';

// Richtung aus den gedrückten Tasten
export function dirFromKeys(keys) {
  throw new Error('TODO k104');
}

// Ein Spielschritt; rand liefert Zufallszahlen in [0, 1)
export function step(state, dir, dt, rand) {
  throw new Error('TODO k105');
}
