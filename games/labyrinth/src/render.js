// render.js – zeichnet Labyrinth-Jagd im Neon-Arcade-Stil auf einen Canvas-2D-Kontext. Abhängig: config.js
import { TILE, HUD, W, H } from './config.js';

export const HUNTER_COLORS = ['#ff2e63', '#ff9f1c', '#b967ff'];

// Hintergrund, Wände, Punkte (klein) und Kraftpillen (groß)
export function drawMaze(ctx, state) {
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1f51ff';
  state.maze.walls.forEach((row, y) => row.forEach((wall, x) => { if (wall) ctx.fillRect(x * TILE, HUD + y * TILE, TILE, TILE); }));
  ctx.fillStyle = '#ffffff';
  for (const d of state.dots) { const [x, y] = d.split(',').map(Number); ctx.fillRect(x * TILE + TILE / 2 - 2, HUD + y * TILE + TILE / 2 - 2, 4, 4); }
  ctx.fillStyle = '#ff00e6';
  for (const d of state.pills) { const [x, y] = d.split(',').map(Number); ctx.fillRect(x * TILE + TILE / 2 - 6, HUD + y * TILE + TILE / 2 - 6, 12, 12); }
}

// Spieler gelb, Jäger in ihrer Farbe, verängstigt cyan
export function drawActors(ctx, state) {
  ctx.fillStyle = '#ffe600';
  ctx.fillRect(state.player.x * TILE + 4, HUD + state.player.y * TILE + 4, TILE - 8, TILE - 8);
  state.hunters.forEach((h, i) => {
    ctx.fillStyle = state.scared > 0 ? '#00e5ff' : HUNTER_COLORS[i % HUNTER_COLORS.length];
    ctx.fillRect(h.x * TILE + 3, HUD + h.y * TILE + 3, TILE - 6, TILE - 6);
  });
}

// Kopfzeile und Meldungen (Spielende, Level geschafft)
export function drawHud(ctx, state) {
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('PUNKTE ' + state.score, 12, 28);
  ctx.textAlign = 'center';
  ctx.fillText('LEVEL ' + state.level, W / 2, 28);
  ctx.textAlign = 'right';
  ctx.fillText('LEBEN ' + state.lives, W - 12, 28);
  ctx.textAlign = 'center';
  if (state.over) { ctx.fillText('GAME OVER', W / 2, H / 2); ctx.fillText('LEERTASTE = NEU', W / 2, H / 2 + 28); }
  if (state.won) { ctx.fillText('LEVEL GESCHAFFT!', W / 2, H / 2); ctx.fillText('LEERTASTE = WEITER', W / 2, H / 2 + 28); }
}

export function render(ctx, state) {
  drawMaze(ctx, state);
  drawActors(ctx, state);
  drawHud(ctx, state);
}
