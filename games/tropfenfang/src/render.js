// render.js – zeichnet Tropfenfang im Neon-Arcade-Stil auf einen Canvas-2D-Kontext. Abhängig: config.js
import { W, H, BUCKET_W, BUCKET_H, BUCKET_Y, DROP_R } from './config.js';

const FARBE = { water: '#00e5ff', gold: '#ffe600', poison: '#39ff14' };

// Hintergrund, Eimer, Tropfen (Quadrate in der Farbe ihrer Art)
// @karte 16 5 draw-scene | Hintergrund, Eimer und Tropfen werden gezeichnet.
// @stufe 1
export function drawScene(ctx, state) {
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ff00e6';
  ctx.fillRect(state.bucket.x, BUCKET_Y, BUCKET_W, BUCKET_H);
  for (const d of state.drops) {
    ctx.fillStyle = FARBE[d.kind];
    ctx.fillRect(d.x - DROP_R, d.y - DROP_R, DROP_R * 2, DROP_R * 2);
  }
}

// Punkte, Leben, Spielende mit Rekord
// @karte 17 5 draw-hud | Punkte, Leben und Spielende werden angezeigt.
// @stufe 1
export function drawHud(ctx, state, best) {
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 40px monospace';
  ctx.fillText(String(state.score), W / 2, 70);
  ctx.font = 'bold 18px monospace';
  ctx.fillText('♥'.repeat(Math.max(0, state.lives)), W / 2, 100);
  if (state.over) {
    ctx.fillText('GAME OVER', W / 2, H / 2 - 60);
    ctx.fillText('REKORD ' + best, W / 2, H / 2 - 30);
    ctx.fillText('LEERTASTE = NEU', W / 2, H / 2);
  }
}

export function render(ctx, state, best) {
  drawScene(ctx, state);
  drawHud(ctx, state, best);
}
