// level.js – Schwierigkeit aus Startstufe und Level: Wortlänge, Zeit je Buchstabe, Maulwürfe gleichzeitig. Abhängig: config.js
import { REACTION } from './config.js';

// Werte für Stufe (1–5, am Anfang gewählt) und Level (ab 1, steigt alle 10 Wörter)
export function levelParams(stufe, level) {
  throw new Error('TODO k40');
}

// Sekunden, die ein Maulwurf mit diesem Wort oben bleibt
export function timeFor(word, p) {
  throw new Error('TODO k41');
}
