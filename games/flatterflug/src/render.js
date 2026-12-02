// render.js – zeichnet Flatterflug im Neon-Arcade-Stil auf einen Canvas-2D-Kontext. Abhängig: config.js
import { W, H, GROUND, BIRD_X, BIRD_SIZE, PIPE_W, GAP } from './config.js';

// Hintergrund, Röhren, Boden, Vogel
export function drawScene(ctx, state) {
  throw new Error('TODO k12');
}

// Punkte, Starthinweis, Spielende mit Rekord; render ruft beide Teile auf
export function drawHud(ctx, state, best) {
  throw new Error('TODO k13');
}

export function render(ctx, state, best) {
  drawScene(ctx, state);
  drawHud(ctx, state, best);
}
