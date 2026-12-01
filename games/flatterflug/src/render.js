// render.js – zeichnet Flatterflug im Neon-Arcade-Stil auf einen Canvas-2D-Kontext. Abhängig: config.js
import { W, H, GROUND, BIRD_X, BIRD_SIZE, PIPE_W, GAP } from './config.js';

// Hintergrund, Röhren, Boden, Vogel
export function drawScene(ctx, state) {
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#39ff14';
  for (const p of state.pipes) {
    ctx.fillRect(p.x, 0, PIPE_W, p.gapY);
    ctx.fillRect(p.x, p.gapY + GAP, PIPE_W, GROUND - p.gapY - GAP);
  }
  ctx.fillStyle = '#ff00e6';
  ctx.fillRect(0, GROUND, W, H - GROUND);
  ctx.fillStyle = '#ffe600';
  ctx.fillRect(BIRD_X, state.bird.y, BIRD_SIZE, BIRD_SIZE);
}

// Punkte, Starthinweis, Spielende mit Rekord; render ruft beide Teile auf
export function drawHud(ctx, state, best) {
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 40px monospace';
  ctx.fillText(String(state.score), W / 2, 70);
  ctx.font = 'bold 18px monospace';
  if (!state.started) ctx.fillText('LEERTASTE = FLATTERN', W / 2, H / 2 - 60);
  if (state.over) {
    ctx.fillText('GAME OVER', W / 2, H / 2 - 60);
    ctx.fillText('REKORD ' + best, W / 2, H / 2 - 30);
  }
}

export function render(ctx, state, best) {
  drawScene(ctx, state);
  drawHud(ctx, state, best);
}
