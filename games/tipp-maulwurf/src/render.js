// render.js – zeichnet Tipp-Maulwurf im Neon-Arcade-Stil: Menü, Löcher mit Wörtern, Anzeige, Spielende. Abhängig: config.js, moles.js, game.js
import { W, H, HOLE_W, HOLE_H } from './config.js';
import { holePos } from './moles.js';
import { stats } from './game.js';

export const STUFEN = ['ANFÄNGER', 'LEICHT', 'MITTEL', 'SCHWER', 'PROFI'];

// Wort mittig um x: richtig getippter Teil grün, restliches Wort weiß (falsch getippter Teil wird nicht angezeigt)
// (In drawWord werden typed-Teile farbig und der unveränderte Teil des Originalworts weiß gezeichnet)
// Wort mittig um x: richtig Getipptes grün, falsch Getipptes rot (nur Übung), Rest weiß
export function drawWord(ctx, mole, x, y) {
  let n = 0;
  while (n < mole.typed.length && mole.typed[n] === mole.word[n]) n++;
  const parts = [[mole.typed.slice(0, n), '#39ff14'], [mole.typed.slice(n), '#ff2e63'], [mole.word.slice(mole.typed.length), '#ffffff']];
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'left';
  let cx = x - ctx.measureText(mole.word).width / 2;
  for (const [text, color] of parts) {
    if (!text) continue;
    ctx.fillStyle = color;
    ctx.fillText(text, cx, y);
    cx += ctx.measureText(text).width;
  }
}

// Hintergrund, 9 Löcher; Maulwurf (gewählter orange), Zeitbalken und Wort
export function drawField(ctx, state) {
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  for (let h = 0; h < 9; h++) {
    const { x, y } = holePos(h);
    ctx.fillStyle = '#2a1050';
    ctx.fillRect(x, y + HOLE_H - 30, HOLE_W, 30);
    const m = state.moles.find((k) => k.hole === h);
    if (!m) continue;
    ctx.fillStyle = m.hole === state.target ? '#ff9f1c' : '#a0522d';
    ctx.fillRect(x + 40, y + 30, HOLE_W - 80, HOLE_H - 50);
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(x, y + HOLE_H + 4, (HOLE_W * m.left) / m.time, 6);
    drawWord(ctx, m, x + HOLE_W / 2, y + 20);
  }
}

// Kopfzeile: Level, Punkte, Leben (Arcade) bzw. ÜBUNG, Serie
export function drawHud(ctx, state) {
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('LEVEL ' + state.level, 20, 40);
  ctx.fillText('PUNKTE ' + state.score, 200, 40);
  ctx.fillText(state.mode === 'arcade' ? '♥'.repeat(state.lives) : 'ÜBUNG', 450, 40);
  ctx.fillText('SERIE ' + state.streak, 640, 40);
}

// Startmenü mit Stufe und Modus
export function drawMenu(ctx, menu) {
  ctx.fillStyle = '#05001a';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff00e6';
  ctx.font = 'bold 48px monospace';
  ctx.fillText('TIPP-MAULWURF', W / 2, 150);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px monospace';
  ctx.fillText('STUFE ' + menu.stufe + ': ' + STUFEN[menu.stufe - 1], W / 2, 280);
  ctx.fillText('MODUS: ' + (menu.mode === 'arcade' ? 'ARCADE' : 'ÜBUNG'), W / 2, 330);
  ctx.font = 'bold 16px monospace';
  ctx.fillText('1–5 / ↑↓ STUFE · ←→ MODUS · ENTER = START', W / 2, 440);
}

// Spielende: Ergebnis und Statistik über dem Feld
export function drawOver(ctx, state) {
  const st = stats(state);
  ctx.fillStyle = '#000000';
  ctx.fillRect(100, 180, W - 200, 240);
  ctx.fillStyle = '#ffe600';
  ctx.textAlign = 'center';
  ctx.font = 'bold 40px monospace';
  ctx.fillText('GAME OVER', W / 2, 240);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('PUNKTE ' + state.score + ' · LEVEL ' + state.level, W / 2, 300);
  ctx.fillText('TREFFSICHER ' + st.accuracy + ' % · ' + st.wpm + ' WPM', W / 2, 340);
  ctx.fillText('ENTER = MENÜ', W / 2, 390);
}

// Ganze Ansicht: Menü oder Spiel (plus Spielende)
export function render(ctx, view) {
  if (view.screen === 'menu') return drawMenu(ctx, view.menu);
  drawField(ctx, view.state);
  drawHud(ctx, view.state);
  if (view.state.over) drawOver(ctx, view.state);
}
