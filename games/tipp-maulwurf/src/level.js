// level.js – Schwierigkeit aus Startstufe und Level: Wortlänge, Zeit je Buchstabe, Maulwürfe gleichzeitig. Abhängig: config.js
import { REACTION } from './config.js';

// Werte für Stufe (1–5, am Anfang gewählt) und Level (ab 1, steigt alle 10 Wörter)
export function levelParams(stufe, level) {
  const lvl = stufe + level - 1;
  return { lvl, minLen: Math.min(2 + lvl, 10), maxLen: Math.min(4 + lvl, 12),
           secPerChar: Math.max(0.3, 1 - 0.07 * lvl), maxMoles: Math.min(3, 1 + Math.floor((lvl - 1) / 3)) };
}

// Sekunden, die ein Maulwurf mit diesem Wort oben bleibt
export function timeFor(word, p) {
  return REACTION + word.length * p.secPerChar;
}
