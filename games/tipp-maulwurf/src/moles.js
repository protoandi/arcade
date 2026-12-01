// moles.js – Löcher und Maulwürfe: Lage, freie Löcher, Auftauchen, Ablauf der Zeit. Abhängig: config.js, words.js, level.js
import { HOLE_W, HOLE_H, GAP_X, GAP_Y, FIELD_X, FIELD_Y } from './config.js';
import { pickWord } from './words.js';
import { timeFor } from './level.js';

// Linke obere Ecke von Loch 0–8 (3 × 3, zeilenweise)
export function holePos(hole) {
  return { x: FIELD_X + (hole % 3) * (HOLE_W + GAP_X), y: FIELD_Y + Math.floor(hole / 3) * (HOLE_H + GAP_Y) };
}

// Löcher 0–8 ohne Maulwurf
export function freeHoles(moles) {
  return [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((h) => !moles.some((m) => m.hole === h));
}

// Neuer Maulwurf in einem zufälligen freien Loch, solange weniger als p.maxMoles oben sind
export function spawnMole(moles, rand, p) {
  if (moles.length >= p.maxMoles) return moles;
  const free = freeHoles(moles);
  const hole = free[Math.floor(rand() * free.length)];
  const word = pickWord(rand, p.minLen, p.maxLen, moles.map((m) => m.word));
  const t = timeFor(word, p);
  return [...moles, { hole, word, typed: '', time: t, left: t }];
}

// Restzeit aller Maulwürfe um dt verringern; abgelaufene tauchen ab (ihre Löcher in expired)
export function tickMoles(moles, dt) {
  const next = moles.map((m) => ({ ...m, left: m.left - dt }));
  return { moles: next.filter((m) => m.left > 0), expired: next.filter((m) => m.left <= 0).map((m) => m.hole) };
}
