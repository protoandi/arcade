// input.js – gedrückte Tasten zu einer Richtung. Keine Abhängigkeiten.

// Menge gedrückter Tasten → -1 (links), 0, 1 (rechts); Pfeile oder A/D
export function pressedToDir(pressed) {
  const left = pressed.has('ArrowLeft') || pressed.has('a');
  const right = pressed.has('ArrowRight') || pressed.has('d');
  return (right ? 1 : 0) - (left ? 1 : 0);
}
