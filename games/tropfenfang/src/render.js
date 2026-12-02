// render.js – zeichnet Tropfenfang im Neon-Arcade-Stil auf einen Canvas-2D-Kontext. Abhängig: config.js
import { W, H, BUCKET_W, BUCKET_H, BUCKET_Y, DROP_R } from './config.js';

const FARBE = { water: '#00e5ff', gold: '#ffe600', poison: '#39ff14' };

// Hintergrund, Eimer, Tropfen (Quadrate in der Farbe ihrer Art)
export function drawScene(ctx, state) {
  throw new Error('TODO k106');
}

// Punkte, Leben, Spielende mit Rekord
export function drawHud(ctx, state, best) {
  throw new Error('TODO k107');
}

export function render(ctx, state, best) {
  drawScene(ctx, state);
  drawHud(ctx, state, best);
}
