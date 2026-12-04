// game.js – Tasten und Spielschritt für Tropfenfang. Abhängig: state.js, physics.js
import { moveBucket, levelFor, spawnInterval, spawnDrop, fallDrops } from './physics.js';
import { resolveDrops } from './state.js';

// Richtung aus den gedrückten Tasten
// @karte 14 4 dir-from-keys | Gedrückte Tasten ergeben die Eimerrichtung.
// @stufe 2
// @regel `keys` ist ein Set mit `e.key`-Werten der gerade gedrückten Tasten.
// @regel Links sind 'ArrowLeft' und 'a', rechts sind 'ArrowRight' und 'd'.
// @regel Nur links gedrückt: -1. Nur rechts: 1. Beides oder nichts: 0.
export function dirFromKeys(keys) {
  const left = keys.has('ArrowLeft') || keys.has('a');
  const right = keys.has('ArrowRight') || keys.has('d');
  return (right ? 1 : 0) - (left ? 1 : 0);
}

// Ein Spielschritt; rand liefert Zufallszahlen in [0, 1)
// @karte 15 8 step | Ein Spielschritt bewegt den Eimer, lässt nach der Stufentaktung einen Tropfen erscheinen, lässt alle Tropfen fallen, wertet sie aus und beendet das Spiel bei 0 Leben; nach Spielende ändert sich nichts mehr.
// @stufe 3
// @hinweis Nutze die fertigen Funktionen aus physics.js und state.js (Karten 02–13), nicht neu schreiben.
export function step(state, dir, dt, rand) {
  if (state.over) return state;
  const level = levelFor(state.caught);
  let drops = state.drops;
  let timer = state.timer + dt;
  const interval = spawnInterval(level);
  if (timer >= interval) { timer -= interval; drops = [...drops, spawnDrop(rand)]; }
  const moved = { ...state, bucket: moveBucket(state.bucket, dir, dt), drops: fallDrops(drops, level, dt), timer };
  const r = resolveDrops(moved);
  return { ...r, over: r.lives <= 0 };
}
