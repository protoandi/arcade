// render.js – zeichnet Blockbrecher im Neon-Arcade-Stil auf einen Canvas-2D-Kontext. Abhängig: config.js
import { W, H } from './config.js';

export const ROW_COLORS = ['#ff2e63', '#ff9f1c', '#ffe600', '#39ff14', '#00e5ff', '#b967ff'];

// Hintergrund, stehende Steine (Farbe je Reihe), Schläger, Ball
export function drawScene(ctx, state) {
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  for (const b of state.bricks) {
    if (!b.alive) continue;
    ctx.fillStyle = ROW_COLORS[b.row % ROW_COLORS.length];
    ctx.fillRect(b.x, b.y, b.w, b.h);
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(state.paddle.x, state.paddle.y, state.paddle.w, state.paddle.h);
  ctx.fillRect(state.ball.x, state.ball.y, state.ball.size, state.ball.size);
}

// Punkte links, Leben rechts, Hinweise in der Mitte
export function drawHud(ctx, state) {
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('PUNKTE ' + state.score, 12, 34);
  ctx.textAlign = 'right';
  ctx.fillText('LEBEN ' + state.lives, W - 12, 34);
  ctx.textAlign = 'center';
  if (state.over) {
    ctx.fillText(state.won ? 'GEWONNEN!' : 'GAME OVER', W / 2, H / 2 + 40);
    ctx.fillText('LEERTASTE = NEU', W / 2, H / 2 + 70);
  } else if (state.stuck) {
    ctx.fillText('LEERTASTE = START', W / 2, H / 2 + 40);
  }
}

export function render(ctx, state) {
  drawScene(ctx, state);
  drawHud(ctx, state);
}
