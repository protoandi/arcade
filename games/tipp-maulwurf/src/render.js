// render.js – zeichnet Tipp-Maulwurf im Neon-Arcade-Stil: Menü, Löcher mit Wörtern, Anzeige, Spielende. Abhängig: config.js, moles.js, game.js
import { W, H, HOLE_W, HOLE_H } from './config.js';
import { holePos } from './moles.js';
import { stats } from './game.js';

export const STUFEN = ['ANFÄNGER', 'LEICHT', 'MITTEL', 'SCHWER', 'PROFI'];

// Wort mittig um x: richtig Getipptes grün, falsch Getipptes rot (nur Übung), Rest weiß
export function drawWord(ctx, mole, x, y) {
  throw new Error('TODO k57');
}

// Hintergrund, 9 Löcher; Maulwurf (gewählter orange), Zeitbalken und Wort
export function drawField(ctx, state) {
  throw new Error('TODO k58');
}

// Kopfzeile: Level, Punkte, Leben (Arcade) bzw. ÜBUNG, Serie
export function drawHud(ctx, state) {
  throw new Error('TODO k59');
}

// Startmenü mit Stufe und Modus
export function drawMenu(ctx, menu) {
  throw new Error('TODO k60');
}

// Spielende: Ergebnis und Statistik über dem Feld
export function drawOver(ctx, state) {
  throw new Error('TODO k61');
}

// Ganze Ansicht: Menü oder Spiel (plus Spielende)
export function render(ctx, view) {
  if (view.screen === 'menu') return drawMenu(ctx, view.menu);
  drawField(ctx, view.state);
  drawHud(ctx, view.state);
  if (view.state.over) drawOver(ctx, view.state);
}
