// render.js – zeichnet Labyrinth-Jagd im Neon-Arcade-Stil auf einen Canvas-2D-Kontext. Abhängig: config.js
import { TILE, HUD, W, H } from './config.js';

export const HUNTER_COLORS = ['#ff2e63', '#ff9f1c', '#b967ff'];

// Hintergrund, Wände, Punkte (klein) und Kraftpillen (groß)
export function drawMaze(ctx, state) {
  throw new Error('TODO k82');
}

// Spieler gelb, Jäger in ihrer Farbe, verängstigt cyan
export function drawActors(ctx, state) {
  throw new Error('TODO k83');
}

// Kopfzeile und Meldungen (Spielende, Level geschafft)
export function drawHud(ctx, state) {
  throw new Error('TODO k84');
}

export function render(ctx, state) {
  drawMaze(ctx, state);
  drawActors(ctx, state);
  drawHud(ctx, state);
}
