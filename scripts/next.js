// next.js – zeigt die nächsten offenen Karten (Status offen), sortiert nach Sprint, Priorität, Name.
// Eingabe: cards/*.md; optional Anzahl als Argument (Standard 5). Ausgabe: je Karte Name, Ziel und Testbefehl.
// Nutzung: npm run next        oder        npm run next -- 10
import { leseKarten } from './karten.js';

const anzahl = Number(process.argv[2] ?? 5);
const offen = leseKarten().filter(k => k.status === 'offen')
  .sort((a, b) => a.sprint - b.sprint || a.prio - b.prio || a.name.localeCompare(b.name)).slice(0, anzahl);

if (!offen.length) console.log('Keine offene Karte. Neue Ideen als Issue oder Karte mit Status „vorschlag“ einreichen (siehe CONTRIBUTING.md).');
for (const k of offen) console.log(`${k.name}\n  Ziel: ${k.ziel}\n  Test: ${k.testbefehl}\n  Karte: cards/${k.datei}\n`);
