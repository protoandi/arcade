// input.js – Tasten zu Schlägerrichtungen. Keine Abhängigkeiten.

// Einzelne Taste → { side, dir } oder null
export function keyToAction(key) {
  const k = key.toLowerCase();
  if (k === 'w') return { side: 'left', dir: -1 };
  if (k === 's') return { side: 'left', dir: 1 };
  if (key === 'ArrowUp') return { side: 'right', dir: -1 };
  if (key === 'ArrowDown') return { side: 'right', dir: 1 };
  return null;
}

// Menge gedrückter Tasten → { left: -1|0|1, right: -1|0|1 }
export function pressedToDirs(pressed) {
  const d = { left: 0, right: 0 };
  for (const k of pressed) {
    const a = keyToAction(k);
    if (a) d[a.side] += a.dir;
  }
  return d;
}
