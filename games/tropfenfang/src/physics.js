// physics.js – Eimer und Tropfen: Bewegung, Stufen, Fangen. Reine Funktionen ohne DOM. Abhängig: config.js
import { W, H, BUCKET_W, BUCKET_H, BUCKET_Y, BUCKET_SPEED, DROP_R, FALL_BASE, FALL_STEP, SPAWN_BASE, SPAWN_STEP, SPAWN_MIN, PER_LEVEL, POISON_CHANCE, GOLD_CHANCE } from './config.js';

// Wert v auf den Bereich lo bis hi begrenzen
export function clamp(v, lo, hi) {
  throw new Error('TODO k92');
}

// Eimer nach links (-1) oder rechts (1) bewegen, im Bild bleiben
export function moveBucket(bucket, dir, dt) {
  throw new Error('TODO k93');
}

// Fallgeschwindigkeit der Tropfen in Pixel pro Sekunde
export function fallSpeed(level) {
  throw new Error('TODO k94');
}

// Stufe aus der Zahl gefangener Tropfen
export function levelFor(caught) {
  throw new Error('TODO k95');
}

// Sekunden zwischen zwei neuen Tropfen
export function spawnInterval(level) {
  throw new Error('TODO k96');
}

// Tropfenart aus einer Zufallszahl r in [0, 1)
export function pickKind(r) {
  throw new Error('TODO k97');
}

// Neuer Tropfen oben an zufälliger Stelle
export function spawnDrop(rand) {
  throw new Error('TODO k98');
}

// Alle Tropfen fallen lassen
export function fallDrops(drops, level, dt) {
  throw new Error('TODO k99');
}

// true, wenn der Tropfen im Eimer landet
export function caughtBy(drop, bucket) {
  throw new Error('TODO k100');
}

// true, wenn der Tropfen unten aus dem Bild ist
export function missed(drop) {
  throw new Error('TODO k101');
}
