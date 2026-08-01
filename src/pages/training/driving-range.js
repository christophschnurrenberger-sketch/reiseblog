'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont } = require('../../components');

const content = `
<p class="lead-p">
  Die Driving Range ist der Ort, an dem Golfanfänger die meiste Zeit verbringen und den geringsten
  Fortschritt machen. Der Grund ist immer derselbe: Hundert Bälle in dreißig Minuten, ohne Ziel, ohne
  Pause, mit dem Driver. Das ist keine Übung, das ist Sport – und zwar einer, der schlechte Bewegungen
  hundertfach einprägt.
</p>

${callout(
  'Der eine Satz, der alles ändert',
  '<p>Auf der Range schlägst du <strong>nicht so viele Bälle wie möglich, sondern so wenige wie nötig</strong>. Fünfzig Bälle mit Routine, Ziel und Pause bringen mehr als zweihundert im Akkord – und kosten die Hälfte.</p>',
  'tip'
)}

${h2('Warum Range-Training oft nichts bringt', 'problem')}
${table({
  head: ['Was Anfänger tun', 'Was dabei passiert', 'Was stattdessen richtig wäre'],
  rows: [
    ['100 Bälle in 30 Minuten', 'Ermüdung, die Technik verfällt ab Ball 40', '50 Bälle in 45 Minuten mit Pausen'],
    ['Ohne Ziel schlagen', 'Keine Rückmeldung, ob der Schlag gut war', 'Für jeden Ball ein konkretes Ziel wählen'],
    ['Nur Driver', 'Der schwerste Schläger, die meiste Frustration', '70 % Eisen, 20 % Hölzer, 10 % Driver'],
    ['Ball an Ball ohne Pause', 'Keine Pre-Shot-Routine, keine Übertragung auf den Platz', '15 Sekunden Pause, volle Routine'],
    ['Nach jedem Fehler die Technik ändern', 'Kein Lernen, nur Chaos', 'Ein Schwunggedanke für die ganze Einheit'],
    ['Perfekte Matten-Lage', 'Fette Schläge werden von der Matte kaschiert', 'Bewusst auf den Treffpunkt achten'],
  ],
})}
${callout(
  'Die Mattenfalle',
  '<p>Auf einer Gummimatte kannst du bis zu fünf Zentimeter hinter dem Ball auftreffen, und der Schläger springt trotzdem sauber in den Ball. Auf Gras wäre derselbe Schlag ein fetter Totalausfall. Wer nur auf Matten übt, entwickelt deshalb einen Treffpunkt, der auf dem Platz nicht funktioniert. Nutze Rasenabschläge, wann immer die Anlage sie anbietet.</p>',
  'warn'
)}

${h2('Die 50-Ball-Struktur', 'struktur')}
<p>
  Diese Aufteilung dauert etwa 45 bis 60 Minuten und kostet einen mittleren Ballkorb. Sie funktioniert
  für jedes Niveau zwischen Handicap 54 und 36.
</p>
${steps([
  {
    title: 'Aufwärmen ohne Ball',
    meta: '5 Minuten · 0 Bälle',
    text: 'Zwei Schläger zusammen halten und zwanzigmal locker durchschwingen. Danach zehn halbe Schwünge mit dem Sand Wedge, ohne Ball. Golf ist eine Rotationsbewegung – ein kalter Rumpf produziert Fehlschläge und Verletzungen.',
  },
  {
    title: 'Kurzes Spiel zum Einfinden',
    meta: '10 Minuten · 10 Bälle',
    text: 'Halbe Schwünge mit dem Sand Wedge auf ein Ziel in 30 bis 40 Metern. Hier geht es nicht um Weite, sondern darum, den Treffpunkt zu finden. Wer mit dem Driver anfängt, hat den Treffpunkt für den Rest der Einheit verloren.',
  },
  {
    title: 'Technikblock',
    meta: '20 Minuten · 20 Bälle',
    text: 'Ein einziger Schwunggedanke, ein einziger Schläger – meist das Eisen 7. Alignment Sticks liegen. Zwischen jedem Ball 15 Sekunden Pause und eine vollständige Pre-Shot-Routine. Das ist der Kern der Einheit.',
    list: [
      'Ein Gedanke, zum Beispiel: „Gewicht startet den Abschwung“',
      'Alignment Sticks für Ausrichtung und Ballposition',
      'Alle fünf Bälle einmal filmen oder bewusst nachspüren',
    ],
  },
  {
    title: 'Schlägerwechsel',
    meta: '10 Minuten · 12 Bälle',
    text: 'Je vier Bälle mit Eisen 9, Hybrid und Holz 5. Nicht um die Schläger zu üben, sondern um zu prüfen, ob dein Schwunggedanke auch mit anderen Längen funktioniert.',
  },
  {
    title: 'Platzsimulation',
    meta: '10 Minuten · 8 Bälle',
    text: 'Der wichtigste und meistübersprungene Block. Spiel im Kopf ein Loch: Abschlag mit Holz 5, dann Eisen 7 zum Grün, dann Wedge. Jeder Ball mit einem anderen Schläger, jeder mit voller Routine. Genau so läuft es auf dem Platz – nie zwanzigmal derselbe Schläger hintereinander.',
  },
])}

${h2('Immer mit Ziel', 'ziel')}
<p>
  Der Unterschied zwischen Schlagen und Üben ist das Ziel. Ohne Ziel weißt du nicht, ob ein Schlag gut
  war – und ohne diese Rückmeldung findet kein Lernen statt.
</p>
${checklist([
  '<strong>Wähle für jeden Ball ein konkretes Ziel</strong> auf der Range: eine Fahne, ein Schild, einen Baum.',
  '<strong>Definiere eine Zielzone</strong>, nicht einen Punkt. Etwa 20 Meter breit ist für Handicap 54 bis 36 realistisch.',
  '<strong>Zähle Treffer.</strong> „Wie viele von zehn landen in der Zone?“ ist eine ehrliche Kennzahl.',
  '<strong>Nutze das Zwischenziel:</strong> Richte über einen Punkt 30 bis 100 cm vor dem Ball aus, nicht über die weit entfernte Fahne.',
])}

${h3('Weiten kalibrieren – die wertvollste Range-Session', 'kalibrieren')}
<p>
  Einmal pro Saison lohnt sich eine Einheit, die nichts mit Technik zu tun hat: das Ausmessen deiner
  echten Schlagweiten. Die meisten Anfänger überschätzen sich um 15 bis 25 Meter – und wählen deshalb
  auf dem Platz systematisch zu wenig Schläger.
</p>
${steps([
  {
    title: 'Zehn Bälle pro Schläger',
    text: 'Schlag mit jedem Schläger deines Halbsatzes zehn Bälle auf ein Ziel mit bekannter Entfernung.',
  },
  {
    title: 'Streiche den besten und den schlechtesten',
    text: 'Die verbleibenden acht sind aussagekräftig. Der eine perfekte Schlag ist nicht deine Weite.',
  },
  {
    title: 'Notiere den Durchschnitt, nicht das Maximum',
    text: 'Deine Schlägerwahl auf dem Platz muss auf dem Durchschnitt beruhen. Wer mit seiner Bestweite plant, kommt in acht von zehn Fällen zu kurz.',
  },
  {
    title: 'Karte ins Bag',
    text: 'Schreib die Werte auf eine Karte und steck sie in eine Bag-Tasche. Dieser Zettel spart mehr Schläge als jede Ausrüstung.',
  },
])}
${callout(
  'Der typische Effekt',
  '<p>Fast alle Anfänger stellen bei dieser Übung fest, dass ihre reale Durchschnittsweite deutlich unter der gefühlten liegt. Das ist keine schlechte Nachricht: Mit einem Schläger mehr in der Hand triffst du entspannter, schlägst nicht mit voller Kraft – und landest tatsächlich näher an der Fahne.</p>',
  'money'
)}

${h2('Range-Etikette', 'etikette')}
${doDont({
  doTitle: 'So verhältst du dich richtig',
  doItems: [
    'In der zugewiesenen Box bleiben, nicht seitlich versetzt schlagen.',
    'Auf der Matte den Divot-Bereich gleichmäßig nutzen, auf Rasen von hinten nach vorn arbeiten.',
    'Ballkorb nach dem Training zurückbringen.',
    'Vor dem Schwung nach links und rechts schauen.',
    'Bei belegter Anlage die Zahl der Bälle begrenzen.',
  ],
  dontTitle: 'Das stört alle anderen',
  dontItems: [
    'Bälle einsammeln, während andere schlagen.',
    'Laut telefonieren oder Musik ohne Kopfhörer.',
    'Zwei Boxen gleichzeitig belegen.',
    'Auf den Ballsammelwagen zielen – das ist gefährlich, nicht witzig.',
    'Schläger nach schlechten Schlägen auf den Boden schlagen.',
  ],
})}

${h2('Range ist nicht Platz', 'unterschied')}
<p>
  Ein Punkt, den viele Anfänger frustriert: Auf der Range läuft es gut, auf dem Platz nicht. Das ist
  normal und hat konkrete Ursachen:
</p>
${table({
  head: ['Auf der Range', 'Auf dem Platz'],
  rows: [
    ['Ebener Untergrund', 'Hanglagen in alle Richtungen'],
    ['Perfekte Lage auf Matte oder kurzem Gras', 'Rough, Divots, nasses Gras, Sand'],
    ['Zwanzig Versuche mit demselben Schläger', 'Ein einziger Versuch, dann anderer Schläger'],
    ['Keine Konsequenz bei Fehlschlägen', 'Verlorener Ball, Strafschlag, Wasser'],
    ['Kein Zeitdruck', 'Gruppe hinter dir, Spieltempo'],
    ['Kein Ergebnisdruck', 'Scorekarte, Mitspieler'],
  ],
})}
${callout(
  'Die Brücke zwischen beidem',
  '<p>Der Platzsimulations-Block am Ende jeder Range-Einheit. Acht Bälle, jeder mit einem anderen Schläger, jeder mit voller Pre-Shot-Routine, jeder auf ein anderes Ziel. Das ist das einzige Range-Training, das sich direkt auf den Platz überträgt – und es wird fast nie gemacht.</p>',
  'tip'
)}
`;

module.exports = article({
  href: '/training/driving-range.html',
  kicker: 'Training · Range',
  title: 'Driving Range richtig nutzen',
  metaTitle: 'Driving Range richtig trainieren: Struktur für Anfänger | Fairway54',
  description:
    'Driving Range effektiv nutzen: warum 100 Bälle nichts bringen, die 50-Ball-Struktur mit fünf Blöcken, Weiten richtig kalibrieren, Range-Etikette und warum es auf dem Platz anders läuft.',
  lead:
    'Fünfzig Bälle mit Struktur schlagen zweihundert im Akkord – und kosten die Hälfte. Mit fertigem Ablaufplan für 45 Minuten.',
  meta: [
    { icon: 'clock', text: '8 Minuten Lesezeit' },
    { icon: 'target', text: 'Fertiger Ablaufplan' },
  ],
  toc: [
    { label: 'Warum Range-Training oft nichts bringt', id: 'problem' },
    { label: 'Die 50-Ball-Struktur', id: 'struktur' },
    { label: 'Immer mit Ziel', id: 'ziel' },
    { label: 'Range-Etikette', id: 'etikette' },
    { label: 'Range ist nicht Platz', id: 'unterschied' },
  ],
  content,
  faq: [
    {
      q: 'Wie viele Bälle soll ich auf der Range schlagen?',
      a: '<p>Etwa 50 in 45 bis 60 Minuten. Ab Ball 40 lässt bei den meisten Anfängern die Technik nach – alles danach prägt eher Fehler ein, als dass es hilft. Weniger Bälle mit Pausen, Zielen und vollständiger Pre-Shot-Routine bringen deutlich mehr als große Mengen im Akkord.</p>',
    },
    {
      q: 'Womit fange ich auf der Range an?',
      a: '<p>Mit dem Sand Wedge und halben Schwüngen, nicht mit dem Driver. Erst den Treffpunkt finden, dann die Länge steigern. Wer kalt mit dem längsten Schläger beginnt, verliert das Gefühl für den Treffmoment für die gesamte Einheit.</p>',
    },
    {
      q: 'Matte oder Rasen – was ist besser?',
      a: '<p>Rasen, wann immer verfügbar. Auf einer Matte springt der Schläger auch dann noch in den Ball, wenn du fünf Zentimeter dahinter auftriffst – auf Gras wäre das ein fetter Schlag. Wer nur auf Matten übt, entwickelt einen Treffpunkt, der auf dem Platz nicht funktioniert.</p>',
    },
    {
      q: 'Warum spiele ich auf der Range besser als auf dem Platz?',
      a: '<p>Weil es zwei verschiedene Sportarten sind: ebener Untergrund gegen Hanglagen, perfekte Lage gegen Rough, zwanzig Versuche gegen einen. Die Brücke ist der Platzsimulations-Block: acht Bälle am Ende jeder Einheit, jeder mit anderem Schläger, anderem Ziel und voller Routine.</p>',
    },
  ],
  related: [
    { href: '/training/golfschwung.html', label: 'Der Golfschwung Schritt für Schritt' },
    { href: '/training/trainingsplan-54-auf-36.html', label: 'Trainingsplan: 54 auf 36' },
    { href: '/platz/course-management.html', label: 'Course Management' },
  ],
});
