// render.js – zeichnet Blockbrecher im Neon-Arcade-Stil auf einen Canvas-2D-Kontext. Abhängig: config.js
import { W, H } from './config.js';

export const ROW_COLORS = ['#ff2e63', '#ff9f1c', '#ffe600', '#39ff14', '#00e5ff', '#b967ff'];

// Hintergrund, stehende Steine (Farbe je Reihe), Schläger, Ball
export function drawScene(ctx, state) {
  throw new Error('TODO k33');
}

// Punkte links, Leben rechts, Hinweise in der Mitte
export function drawHud(ctx, state) {
  throw new Error('TODO k34');
}

export function render(ctx, state) {
  drawScene(ctx, state);
  drawHud(ctx, state);
}
