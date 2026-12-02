// karten.js – liest die Karten aus cards/ (Frontmatter, Ziel, Testbefehl). Gemeinsamer Baustein für check.js und next.js.
// Eingabe: Ordner cards/ (kNN-*.md, Format siehe cards/README.md). Ausgabe: Liste von Objekten { name, status, prio, sprint, ziel, testbefehl, testdatei }.
// Abhängigkeiten: nur Node (≥ 20).
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// Abschnitt „## <titel>“ einer Karte als Text
function abschnitt(text, titel) {
  const m = text.match(new RegExp(`^## ${titel}\\n([\\s\\S]*?)(?=^## |$(?![\\s\\S]))`, 'm'));
  return m ? m[1].trim() : '';
}

// Alle Karten lesen, sortiert nach Name
export function leseKarten(ordner = join(ROOT, 'cards')) {
  return readdirSync(ordner).filter(f => /^k\d+.*\.md$/.test(f)).sort().map(datei => {
    const text = readFileSync(join(ordner, datei), 'utf8');
    const kopf = Object.fromEntries([...(text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '').matchAll(/^(\w+):\s*(.*)$/gm)].map(m => [m[1], m[2].trim()]));
    const testbefehl = abschnitt(text, 'Test').match(/`([^`]+)`/)?.[1] ?? '';
    return {
      name: datei.replace(/\.md$/, ''), datei, status: kopf.status ?? '', prio: Number(kopf.prio ?? 9), sprint: kopf.sprint ? Number(kopf.sprint) : 999,
      ziel: abschnitt(text, 'Ziel').split('\n')[0], testbefehl, testdatei: testbefehl.match(/(\S+\.test\.js)/)?.[1] ?? '',
    };
  });
}
