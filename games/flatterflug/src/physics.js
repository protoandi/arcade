// physics.js – Vogel und Röhren: Bewegung und Kollision, reine Funktionen. Abhängig: config.js
import { W, GROUND, GRAVITY, FLAP, BIRD_X, BIRD_SIZE, PIPE_W, GAP, PIPE_SPEED, MARGIN } from './config.js';

// Schwerkraft für dt Sekunden: erst Geschwindigkeit, dann Höhe
export function applyGravity(bird, dt) {
  const vy = bird.vy + GRAVITY * dt;
  return { ...bird, vy, y: bird.y + vy * dt };
}

// Flügelschlag: Geschwindigkeit nach oben setzen
export function flap(bird) {
  return { ...bird, vy: FLAP };
}

// Neue Röhre am rechten Rand, Lücke zufällig zwischen MARGIN und GROUND - GAP - MARGIN
export function spawnPipe(rand) {
  return { x: W, gapY: MARGIN + rand() * (GROUND - GAP - 2 * MARGIN), passed: false };
}

// Röhren nach links schieben, Röhren außerhalb des Bilds entfernen
export function movePipes(pipes, dt) {
  return pipes.map((p) => ({ ...p, x: p.x - PIPE_SPEED * dt })).filter((p) => p.x + PIPE_W > 0);
}

// true, wenn der Vogel die Röhre oben oder unten berührt
export function hitsPipe(bird, pipe) {
  const inX = BIRD_X + BIRD_SIZE > pipe.x && BIRD_X < pipe.x + PIPE_W;
  return inX && (bird.y < pipe.gapY || bird.y + BIRD_SIZE > pipe.gapY + GAP);
}

// true, wenn der Vogel oben hinausfliegt oder den Boden berührt
export function hitsBounds(bird) {
  return bird.y < 0 || bird.y + BIRD_SIZE > GROUND;
}

// Röhren, die der Vogel hinter sich hat, als passiert markieren und zählen
export function countPassed(pipes) {
  let gained = 0;
  const out = pipes.map((p) => {
    if (!p.passed && p.x + PIPE_W < BIRD_X) { gained++; return { ...p, passed: true }; }
    return p;
  });
  return { pipes: out, gained };
}
