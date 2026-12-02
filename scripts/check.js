// check.js – prüft alle Karten: Test je Karte ausführen und mit dem Status der Karte vergleichen.
// Regel: Karten mit Status erledigt, getestet oder abgenommen müssen grün sein; offene Karten dürfen rot sein (Gerüst).
// Eingabe: cards/*.md. Ausgabe: Tabelle auf stdout; Exit 1, wenn eine Karte ihren Status nicht erfüllt.
// Nutzung: npm run check   (auch in der CI)
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { leseKarten, ROOT } from './karten.js';

const MUSS_GRUEN = new Set(['erledigt', 'getestet', 'abgenommen']);
const zaehler = {}; const fehler = [];

for (const k of leseKarten()) {
  let gruen = null;
  if (k.testdatei && existsSync(join(ROOT, k.testdatei))) {
    gruen = spawnSync(process.execPath, ['--test', k.testdatei], { cwd: ROOT, stdio: 'ignore' }).status === 0;
  } else if (MUSS_GRUEN.has(k.status)) {
    fehler.push(`${k.name}: Status ${k.status}, aber Testdatei fehlt (${k.testdatei || 'kein Testbefehl'})`);
  }
  const z = `${k.status} / ${gruen === null ? 'kein Test' : gruen ? 'grün' : 'rot'}`;
  zaehler[z] = (zaehler[z] ?? 0) + 1;
  if (MUSS_GRUEN.has(k.status) && gruen === false) fehler.push(`${k.name}: Status ${k.status}, aber Test rot (${k.testbefehl})`);
}

console.log('Karten nach Status / Test:');
for (const [z, n] of Object.entries(zaehler).sort()) console.log(`  ${String(n).padStart(3)}  ${z}`);
if (fehler.length) { console.error(`\nFEHLER (${fehler.length}):\n` + fehler.slice(0, 10).map(f => '  ' + f).join('\n') + (fehler.length > 10 ? `\n  … und ${fehler.length - 10} weitere` : '')); process.exit(1); }
console.log('\nAlle Karten erfüllen ihren Status.');
