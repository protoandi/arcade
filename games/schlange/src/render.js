// render.js – zeichnet Schlange im Neon-Arcade-Stil auf einen Canvas-2D-Kontext. Abhängig: config.js
import { W, H, CELL } from './config.js';

// Hintergrund, Futter, Schlange (je Feld ein Quadrat mit 1 Pixel Rand)
export function drawScene(ctx, state) {
  throw new Error('TODO k120');
}

// Punkte und Spielende mit Rekord
export function drawHud(ctx, state, best) {
  throw new Error('TODO k121');
}

export function render(ctx, state, best) {
  drawScene(ctx, state);
  drawHud(ctx, state, best);
}
