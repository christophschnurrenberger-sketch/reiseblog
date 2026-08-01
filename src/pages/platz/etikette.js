'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont, stats } = require('../../components');

const content = `
<p class="lead-p">
  Golf hat eine Besonderheit, die es von fast jedem anderen Sport unterscheidet: Es gibt keinen
  Schiedsrichter. Das Spiel funktioniert, weil sich alle an ungeschriebene Regeln halten. Und
  genau hier – nicht bei der Technik – fallen Anfänger auf. Die gute Nachricht: Etikette lässt
  sich in zwanzig Minuten lernen, und wer sie beherrscht, ist in jedem Flight willkommen,
  egal wie hoch das Handicap ist.
</p>

${stats([
  { value: '3', label: 'Grundpfeiler', note: 'Sicherheit, Spieltempo, Platzpflege. Alles andere folgt daraus.' },
  { value: '4:00–4:30', label: 'Stunden', note: 'sind die übliche Zielzeit für eine 18-Loch-Runde.' },
  { value: '0', label: 'Toleranz', note: 'gibt es für Sicherheitsverstöße – Bälle sind gefährliche Geschosse.' },
])}

${h2('Pfeiler 1: Sicherheit', 'sicherheit')}
<p>
  Ein Golfball erreicht Geschwindigkeiten weit über 150 km/h. Eine Kopfverletzung durch einen
  Golfball kann tödlich sein. Deshalb ist Sicherheit der einzige Bereich der Etikette, bei dem es
  keinerlei Spielraum gibt.
</p>
${checklist([
  '<strong>Nie schlagen, solange jemand in Reichweite ist.</strong> Und Reichweite heißt: deine <em>beste</em> mögliche Länge plus Puffer – nicht deine durchschnittliche.',
  '<strong>„Fore!“ rufen</strong>, sobald ein Ball in Richtung anderer Personen fliegt. Laut, sofort, ohne Zögern. Peinlichkeit ist kein Argument.',
  '<strong>Bei „Fore!“ selbst:</strong> Kopf mit den Armen schützen und wegducken – nicht suchen, woher der Ruf kam.',
  '<strong>Abstand halten</strong>, wenn andere schlagen. Nie direkt hinter oder seitlich neben jemandem stehen, der ausholt.',
  '<strong>Nach Probeschwüngen umschauen</strong>, bevor du zum eigentlichen Schlag ansetzt.',
  '<strong>Nicht auf Platzarbeiter oder Ballsammelfahrzeuge schlagen</strong> – auch nicht „zum Spaß“.',
])}

${h2('Pfeiler 2: Spieltempo', 'tempo')}
<p>
  Der häufigste Grund, warum sich erfahrene Spieler über Anfänger ärgern, ist nicht schlechtes Golf
  – es ist langsames Golf. Und langsam wird man selten durch viele Schläge, sondern durch
  unnötige Wartezeiten zwischen den Schlägen.
</p>

${h3('Ready Golf: die wichtigste Regel', 'ready-golf')}
<p>
  Klassisch schlägt derjenige zuerst, der am weitesten vom Loch entfernt ist. <strong>Ready Golf</strong>
  dreht das um: Es schlägt, wer bereit ist – sofern es sicher ist. Das ist heute ausdrücklich empfohlen
  und spart pro Runde 20 bis 30 Minuten.
</p>
${checklist([
  'Bereite deinen Schlag vor, <strong>während</strong> andere spielen: Schläger wählen, Entfernung schätzen, Ziel festlegen.',
  'Geh direkt zu deinem Ball, statt der Gruppe hinterherzulaufen.',
  'Wer als Erster bereit ist und sicher schlagen kann, schlägt.',
  'Auf dem Grün: Wer bereit ist, puttet – nicht warten, bis der Weiteste dran war.',
  'Kurze Putts direkt ausputten, statt zu markieren und später erneut anzutreten.',
])}

${h3('Konkrete Zeitfresser vermeiden', 'zeitfresser')}
${table({
  head: ['Zeitfresser', 'Kostet', 'Besser'],
  rows: [
    ['Ball zu lange suchen', 'bis zu 20 Min pro Runde', 'Drei-Minuten-Grenze einhalten, provisorischen Ball spielen'],
    ['Scorekarte auf dem Grün schreiben', '10–15 Min pro Runde', 'Am nächsten Abschlag notieren'],
    ['Bag auf der falschen Grünseite abstellen', '5–10 Min pro Runde', 'Bag auf der Seite abstellen, die zum nächsten Abschlag führt'],
    ['Zu lange über dem Ball verharren', '10 Min pro Runde', 'Routine unter 15 Sekunden'],
    ['Erst am Ball über den Schläger nachdenken', '8–12 Min pro Runde', 'Beim Hingehen entscheiden'],
    ['Mehrere Probeschwünge', '5–10 Min pro Runde', 'Maximal einer'],
  ],
})}

${h3('Durchspielen lassen', 'durchspielen')}
<p>
  Wenn zwischen dir und der Gruppe vor dir ein <strong>ganzes Loch frei</strong> ist und die Gruppe
  hinter dir wartet, lässt du durchspielen. Das ist kein Eingeständnis von Unfähigkeit, sondern
  souveränes Verhalten – und es nimmt dir selbst den Druck für den Rest der Runde.
</p>
${steps([
  { title: 'Winke die Gruppe hinter dir heran', text: 'Deutliches Handzeichen, damit klar ist, dass es eine Einladung ist.' },
  { title: 'Tritt mit deinem Bag zur Seite', text: 'Außerhalb der Spiellinie, in sicherem Abstand.' },
  { title: 'Warte, bis die Gruppe außer Reichweite ist', text: 'Erst dann weiterspielen.' },
])}

${h2('Pfeiler 3: Platzpflege', 'platzpflege')}
<p>
  Ein Golfplatz ist eine gepflegte Rasenfläche, die täglich von hunderten Spielern beschädigt wird.
  Dass sie trotzdem bespielbar bleibt, liegt daran, dass jeder seine eigenen Spuren beseitigt.
</p>
${table({
  head: ['Schaden', 'Was du tust', 'Warum es zählt'],
  rows: [
    [
      '<strong>Divot</strong> (herausgeschlagenes Rasenstück)',
      'Zurücklegen und antreten, oder mit dem bereitgestellten Sandgemisch füllen',
      'Wächst sonst wochenlang nicht nach',
    ],
    [
      '<strong>Pitchmarke</strong> (Einschlagloch auf dem Grün)',
      'Mit der Pitchgabel von den Rändern zur Mitte hebeln, dann mit dem Putter glattklopfen',
      'Sofort repariert: 24 Stunden. Nicht repariert: bis zu drei Wochen',
    ],
    ['<strong>Bunker</strong>', 'Fußspuren und Divot harken, an der flachsten Stelle verlassen', 'Der nächste Spieler soll eine faire Lage haben'],
    ['<strong>Trolley auf dem Grün</strong>', 'Niemals – Trolleys bleiben mindestens 3 Meter vom Grün entfernt', 'Räder hinterlassen dauerhafte Spuren'],
    ['<strong>Fahne</strong>', 'Vorsichtig ablegen, nicht fallen lassen; nie auf das Grün werfen', 'Die Fahnenstange schlägt Dellen ins Grün'],
    ['<strong>Zigaretten und Müll</strong>', 'Mitnehmen', 'Selbstverständlich, wird aber oft vergessen'],
  ],
})}
${callout(
  'Die Regel, an der man Anfänger erkennt',
  '<p>Repariere <strong>zwei</strong> Pitchmarken pro Grün: deine eigene und eine fremde. Wer das tut, hat den Geist der Sache verstanden – und es fällt erfahrenen Spielern positiv auf.</p>',
  'tip'
)}

${h2('Verhalten auf dem Grün', 'gruen')}
${checklist([
  '<strong>Nie auf die Puttlinie treten.</strong> Die gedachte Linie zwischen Ball und Loch eines Mitspielers ist tabu – auch die Verlängerung dahinter.',
  '<strong>Nicht im Sichtfeld stehen</strong>, wenn jemand puttet. Nicht direkt hinter dem Ball, nicht hinter dem Loch, nicht in der Verlängerung der Linie.',
  '<strong>Still stehen</strong>, solange jemand puttet. Kein Klimpern mit Münzen, kein Klettverschluss am Handschuh.',
  '<strong>Keinen Schatten auf die Linie werfen.</strong>',
  '<strong>Grün zügig verlassen</strong>, sobald alle ausgeputtet haben. Die Karte wird am nächsten Abschlag geschrieben.',
])}

${h2('Umgang mit den Mitspielern', 'mitspieler')}
${doDont({
  doTitle: 'So bist du ein angenehmer Flightpartner',
  doItems: [
    'Vor der Runde vorstellen, nach der Runde Handschlag – mit abgenommener Cap.',
    'Gute Schläge der anderen anerkennen, schlechte kommentarlos lassen.',
    'Beim Ballsuchen mithelfen.',
    'Die Fahne bedienen, wenn jemand darum bittet.',
    'Sagen, dass du Anfänger bist – das schafft Klarheit statt Rätselraten.',
    'Ruhig bleiben, wenn es schlecht läuft.',
  ],
  dontTitle: 'Das nervt jeden Mitspieler',
  dontItems: [
    'Ungefragt Tipps zur Technik geben.',
    'Sich für jeden schlechten Schlag entschuldigen.',
    'Handy klingeln lassen oder telefonieren.',
    'Schläger werfen oder laut fluchen.',
    'Während des Schwungs eines anderen reden oder sich bewegen.',
    'Nach jedem Loch die eigene Runde ausführlich analysieren.',
  ],
})}
${callout(
  'Der wichtigste Satz für Anfänger',
  '<p>Erfahrene Golfer haben mit hohen Handicaps kein Problem – jeder hat einmal angefangen. Was stört, ist Rücksichtslosigkeit: langsames Spiel, nicht reparierte Pitchmarken, ungeharkte Bunker. <strong>Schlechtes Golf ist nie ein Problem. Schlechtes Benehmen schon.</strong></p>',
  'info'
)}

${h2('Kleidung und Clubhaus', 'clubhaus')}
${checklist([
  '<strong>Cap im Clubhaus abnehmen.</strong> Gilt als Grundhöflichkeit, besonders auf traditionellen Anlagen.',
  '<strong>Golfschuhe:</strong> Spikeless dürfen fast überall anbehalten werden, Softspikes werden meist ausgezogen.',
  '<strong>Umkleide nutzen</strong> statt sich auf dem Parkplatz umzuziehen.',
  '<strong>Dresscode einhalten</strong> – Details unter <a href="/ausruestung/kleidung-dresscode.html">Kleidung &amp; Dresscode</a>.',
  '<strong>Nach der Runde:</strong> Das gemeinsame Getränk gehört zur Kultur und ist der beste Weg, Mitspieler zu finden.',
])}

${h2('Die sieben häufigsten Etikette-Fehler von Anfängern', 'fehler')}
${checklist(
  [
    '<strong>Zu langsam spielen</strong>, ohne es zu merken – der mit Abstand häufigste Fehler.',
    '<strong>Pitchmarken nicht reparieren</strong>, weil man sie schlicht nicht kennt.',
    '<strong>Trolley über das Grün ziehen</strong> oder zu nah heranfahren.',
    '<strong>Auf dem Grün die Scorekarte schreiben</strong>, während die nächste Gruppe wartet.',
    '<strong>Auf die Puttlinie treten</strong> – unbewusst, aber für alle sichtbar.',
    '<strong>Nicht „Fore!“ rufen</strong> aus Verlegenheit.',
    '<strong>Bunker nicht harken</strong> oder den Rechen im Bunker liegen lassen.',
  ],
  { tone: 'dont' }
)}
`;

module.exports = article({
  href: '/platz/etikette.html',
  kicker: 'Auf dem Platz · Verhalten',
  title: 'Etikette und Knigge',
  metaTitle: 'Golf-Etikette für Anfänger: Die wichtigsten Regeln 2026 | Fairway54',
  description:
    'Golf-Etikette verständlich erklärt: die drei Grundpfeiler Sicherheit, Spieltempo und Platzpflege, Ready Golf, Verhalten auf dem Grün, Umgang mit Mitspielern und die sieben häufigsten Anfängerfehler.',
  lead:
    'Drei Grundpfeiler, zwanzig Minuten Lesezeit – und du fällst auf dem Platz nicht mehr als Anfänger auf. Schlechtes Golf ist nie ein Problem, schlechtes Benehmen schon.',
  meta: [
    { icon: 'clock', text: '10 Minuten Lesezeit' },
    { icon: 'users', text: '3 Grundpfeiler' },
    { icon: 'shield', text: 'Inklusive Sicherheit' },
  ],
  toc: [
    { label: 'Pfeiler 1: Sicherheit', id: 'sicherheit' },
    { label: 'Pfeiler 2: Spieltempo', id: 'tempo' },
    { label: 'Pfeiler 3: Platzpflege', id: 'platzpflege' },
    { label: 'Verhalten auf dem Grün', id: 'gruen' },
    { label: 'Umgang mit Mitspielern', id: 'mitspieler' },
    { label: 'Die sieben häufigsten Fehler', id: 'fehler' },
  ],
  content,
  faq: [
    {
      q: 'Was ist Ready Golf?',
      a: '<p>Eine Spielweise, bei der schlägt, wer bereit ist – statt strikt nach der klassischen Reihenfolge, bei der der Weiteste zuerst spielt. Voraussetzung ist, dass es sicher ist. Ready Golf ist heute ausdrücklich empfohlen und spart pro Runde 20 bis 30 Minuten.</p>',
    },
    {
      q: 'Wie repariere ich eine Pitchmarke richtig?',
      a: '<p>Steck die Pitchgabel schräg am Rand des Lochs ein und hebele den Rand vorsichtig zur Mitte – ringsherum. Nicht die Mitte hochhebeln, das reißt die Wurzeln ab. Anschließend mit der Putterschle glattklopfen. Sofort repariert heilt eine Pitchmarke in 24 Stunden, unrepariert braucht sie bis zu drei Wochen.</p>',
    },
    {
      q: 'Wann muss ich durchspielen lassen?',
      a: '<p>Wenn zwischen dir und der Gruppe vor dir ein ganzes Loch frei ist und die Gruppe hinter dir warten muss. Winke sie heran, tritt mit deinem Bag zur Seite und warte, bis alle außer Reichweite sind. Das ist souveränes Verhalten, kein Eingeständnis.</p>',
    },
    {
      q: 'Was rufe ich, wenn mein Ball auf jemanden zufliegt?',
      a: '<p>Laut und sofort „Fore!“. Zögere nicht aus Verlegenheit – ein Golfball erreicht über 150 km/h und kann schwere Verletzungen verursachen. Hörst du selbst „Fore!“, schütze den Kopf mit den Armen und duck dich weg, statt zu suchen, woher der Ruf kam.</p>',
    },
    {
      q: 'Stört es andere, wenn ich als Anfänger mitspiele?',
      a: '<p>Nein – solange du zügig spielst, den Platz pflegst und niemanden gefährdest. Erfahrene Golfer haben mit hohen Handicaps kein Problem, jeder hat einmal angefangen. Was stört, ist Rücksichtslosigkeit, nicht mangelndes Können. Sag am ersten Abschlag ruhig, dass du Anfänger bist.</p>',
    },
  ],
  related: [
    { href: '/platz/erste-runde.html', label: 'Die erste Runde' },
    { href: '/platz/golfregeln-kompakt.html', label: 'Golfregeln kompakt' },
    { href: '/ausruestung/kleidung-dresscode.html', label: 'Kleidung & Dresscode' },
  ],
});
