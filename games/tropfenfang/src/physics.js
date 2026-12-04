// physics.js – Eimer und Tropfen: Bewegung, Stufen, Fangen. Reine Funktionen ohne DOM. Abhängig: config.js
import { W, H, BUCKET_W, BUCKET_H, BUCKET_Y, BUCKET_SPEED, DROP_R, FALL_BASE, FALL_STEP, SPAWN_BASE, SPAWN_STEP, SPAWN_MIN, PER_LEVEL, POISON_CHANCE, GOLD_CHANCE } from './config.js';

// Wert v auf den Bereich lo bis hi begrenzen
// @karte 02 2 clamp | Werte werden auf einen Bereich begrenzt.
// @stufe 1
export function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

// Eimer nach links (-1) oder rechts (1) bewegen, im Bild bleiben
// @karte 03 3 move-bucket | Der Eimer fährt mit Tastenrichtung und bleibt im Bild.
// @stufe 2
// @regel Rückgabe ist ein neuer Eimer `{ ...bucket, x }`; der übergebene Eimer bleibt unverändert.
// @regel x = alte x + dir * BUCKET_SPEED * dt, dabei dir = -1, 0 oder 1.
// @regel x bleibt zwischen 0 und W - BUCKET_W (nutze `clamp`, Karte 92).
export function moveBucket(bucket, dir, dt) {
  return { ...bucket, x: clamp(bucket.x + dir * BUCKET_SPEED * dt, 0, W - BUCKET_W) };
}

// Fallgeschwindigkeit der Tropfen in Pixel pro Sekunde
// @karte 04 3 fall-speed | Mit jeder Stufe fallen die Tropfen schneller.
// @stufe 2
// @regel Stufe 1 fällt mit FALL_BASE Pixel pro Sekunde.
// @regel Jede weitere Stufe ist um FALL_STEP schneller.
export function fallSpeed(level) {
  return FALL_BASE + FALL_STEP * (level - 1);
}

// Stufe aus der Zahl gefangener Tropfen
// @karte 05 3 level-for | Die Stufe steigt mit den gefangenen Tropfen.
// @stufe 2
// @regel Start ist Stufe 1.
// @regel Nach jeweils PER_LEVEL gefangenen Tropfen steigt die Stufe um 1 (bei 0 bis PER_LEVEL - 1 gefangenen ist es Stufe 1).
export function levelFor(caught) {
  return 1 + Math.floor(caught / PER_LEVEL);
}

// Sekunden zwischen zwei neuen Tropfen
// @karte 06 4 spawn-interval | Auf höheren Stufen erscheinen Tropfen in kürzerem Abstand, aber nie schneller als SPAWN_MIN.
// @stufe 3
export function spawnInterval(level) {
  return Math.max(SPAWN_MIN, SPAWN_BASE - SPAWN_STEP * (level - 1));
}

// Tropfenart aus einer Zufallszahl r in [0, 1)
// @karte 07 4 pick-kind | Aus einer Zufallszahl wird die Tropfenart: die kleinsten Werte sind giftig, danach golden, der Rest Wasser (Anteile aus config.js).
// @stufe 3
export function pickKind(r) {
  if (r < POISON_CHANCE) return 'poison';
  if (r < POISON_CHANCE + GOLD_CHANCE) return 'gold';
  return 'water';
}

// Neuer Tropfen oben an zufälliger Stelle
// @karte 08 4 spawn-drop | Neue Tropfen erscheinen oben an zufälliger Stelle mit zufälliger Art.
// @stufe 2
// @regel Erst `rand()` für die Stelle: x = DROP_R + rand() * (W - 2 * DROP_R).
// @regel Dann `rand()` noch einmal für die Art: `pickKind(rand())` (Karte 97).
// @regel y = -DROP_R. Rückgabe `{ x, y, kind }`.
export function spawnDrop(rand) {
  const x = DROP_R + rand() * (W - 2 * DROP_R);
  return { x, y: -DROP_R, kind: pickKind(rand()) };
}

// Alle Tropfen fallen lassen
// @karte 09 4 fall-drops | Tropfen fallen mit der Geschwindigkeit der aktuellen Stufe.
// @stufe 2
// @regel Rückgabe ist eine neue Liste neuer Tropfen; die Eingabe bleibt unverändert.
// @regel Jeder Tropfen: y = y + fallSpeed(level) * dt (Karte 94); alle anderen Felder bleiben.
export function fallDrops(drops, level, dt) {
  return drops.map((d) => ({ ...d, y: d.y + fallSpeed(level) * dt }));
}

// true, wenn der Tropfen im Eimer landet
// @karte 10 5 caught-by | Ein Tropfen gilt als gefangen, wenn er den Eimer berührt: seine Mitte liegt zwischen linker und rechter Eimerkante, und er reicht in die Höhe des Eimers.
// @stufe 3
export function caughtBy(drop, bucket) {
  const inX = drop.x >= bucket.x && drop.x <= bucket.x + BUCKET_W;
  const inY = drop.y + DROP_R >= BUCKET_Y && drop.y - DROP_R <= BUCKET_Y + BUCKET_H;
  return inX && inY;
}

// true, wenn der Tropfen unten aus dem Bild ist
// @karte 11 3 missed | Ein Tropfen gilt als verpasst, sobald er unten vollständig aus dem Bild gefallen ist.
// @stufe 3
export function missed(drop) {
  return drop.y - DROP_R > H;
}
