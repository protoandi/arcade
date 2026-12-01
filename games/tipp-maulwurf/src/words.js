// words.js – deutsche Übungswörter (klein, mit Umlauten) und Auswahl nach Länge. Keine Abhängigkeiten.
export const WORDS = (
  'arm bus dach eis fee gas hut igel jahr kuh laut maus nest ohr pol rad see tor uhr vase wal zoo axt bad ' +
  'ente fisch gabel hose insel jacke kerze lampe mond nebel oma pinsel quark rose sofa tisch uhu vogel wolke zebra ' +
  'apfel birne decke ferse geige hafen kabel leiter mantel nadel ofen paket regen sattel teller ufer waage zange ' +
  'ameise brücke dünger fenster garten honig kanne löffel möhre nudeln orgel pflaume raupe schule tasche würfel zucker ' +
  'abenteuer bleistift drachen erdbeere fahrrad gewitter heizung kartoffel laterne maulwurf notizbuch ölkanne ' +
  'pfannkuchen quelle rucksack schrank tastatur übung vorhang wanderweg zahnbürste ' +
  'abendessen bahnhof computer dachrinne eichhörnchen feuerwehr glühbirne hängematte kühlschrank ' +
  'leuchtturm märchenbuch nachtigall obstkorb papierkorb regenschirm schmetterling taschenlampe ' +
  'vogelnest wasserfall zitronensaft apfelbaum briefkasten dampflok fingerspitze gartenzaun handschuh ' +
  'kinderwagen löwenzahn mittagessen nordpol ostereier pfefferminz radiergummi sonnenblume tannenbaum ' +
  'blumenwiese eisenbahn fallschirm geburtstag holzhammer joghurtbecher kugelschreiber lesebrille ' +
  'mikrofon nashorn ölgemälde plattenspieler rennwagen spielplatz tintenfisch wetterbericht zauberstab'
).split(' ');

// Alle Wörter mit min ≤ Länge ≤ max
export function wordsBetween(min, max) {
  return WORDS.filter((w) => w.length >= min && w.length <= max);
}

// Zufälliges Wort der passenden Länge, dessen Anfangsbuchstabe noch kein Wort in taken hat
export function pickWord(rand, min, max, taken) {
  const firsts = taken.map((t) => t[0]);
  const list = wordsBetween(min, max).filter((w) => !firsts.includes(w[0]));
  return list[Math.floor(rand() * list.length)];
}
