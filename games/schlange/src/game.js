// game.js – Tasten und Spielschritt für Schlange. Abhängig: logic.js, state.js
import { stepInterval } from './logic.js';
import { tick } from './state.js';

// Richtung zu einer Taste (e.key), sonst null
export function dirFromKey(key) {
  throw new Error('TODO k118');
}

// Ein Spielschritt: Zeit sammeln, bei Ablauf des Takts einen tick ausführen
export function step(state, wanted, dt, rand) {
  throw new Error('TODO k119');
}
