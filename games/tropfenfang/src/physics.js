// physics.js – Eimer und Tropfen: Bewegung, Stufen, Fangen. Reine Funktionen ohne DOM. Abhängig: config.js
import { W, H, BUCKET_W, BUCKET_H, BUCKET_Y, BUCKET_SPEED, DROP_R, FALL_BASE, FALL_STEP, SPAWN_BASE, SPAWN_STEP, SPAWN_MIN, PER_LEVEL, POISON_CHANCE, GOLD_CHANCE } from './config.js';

// Wert v auf den Bereich lo bis hi begrenzen
export function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

// Eimer nach links (-1) oder rechts (1) bewegen, im Bild bleiben
export function moveBucket(bucket, dir, dt) {
  const dx = dir * BUCKET_SPEED * dt;
  const minX = 0;
  const maxX = W - BUCKET_W;
  return { ...bucket, x: clamp(bucket.x + dx, minX, maxX) };
}

// Fallgeschwindigkeit der Tropfen in Pixel pro Sekunde
export function fallSpeed(level) {
  return FALL_BASE + level * FALL_STEP;
}

// Stufe aus der Zahl gefangener Tropfen
export function levelFor(caught) {
  return Math.floor(caught / PER_LEVEL) + 1;
}

// Sekunden zwischen zwei neuen Tropfen
export function spawnInterval(level) {
  return Math.max(SPAWN_MIN, SPAWN_BASE - level * SPAWN_STEP);
}

// Tropfenart aus einer Zufallszahl r in [0, 1)
export function pickKind(r) {
  if (r < GOLD_CHANCE) return 'gold';
  if (r < GOLD_CHANCE + POISON_CHANCE) return 'poison';
  return 'water';
}

// Neuer Tropfen oben an zufälliger Stelle
export function spawnDrop(rand) {
  return {
    x: DROP_R + rand() * (W - 2 * DROP_R),
    y: -DROP_R,
    kind: pickKind(rand()),
  };
}

// Alle Tropfen fallen lassen
export function fallDrops(drops, level, dt) {
  const speed = fallSpeed(level);
  return drops.map(d => ({ ...d, y: d.y + speed * dt }));
}

// true, wenn der Tropfen im Eimer landet
export function caughtBy(drop, bucket) {
  return (
    drop.y + DROP_R >= BUCKET_Y &&
    drop.y - DROP_R <= BUCKET_Y + BUCKET_H &&
    drop.x >= bucket.x &&
    drop.x <= bucket.x + BUCKET_W
  );
}

// true, wenn der Tropfen unten aus dem Bild ist
export function missed(drop) {
  return drop.y - DROP_R > H;
}
