'use strict';

const article = require('../_article');
const { h2, h3, callout, table, checklist, steps, doDont, stats } = require('../../components');

const content = `
<p class="lead-p">
  Putten ist der billigste Trainingsbereich im Golf: Das Übungsgrün kostet nichts, du brauchst keine
  Bälle nachzukaufen, und du kannst es zu Hause im Flur trainieren. Gleichzeitig macht es rund
  40 Prozent deiner Schläge aus. Kein anderes Verhältnis von Aufwand zu Ertrag ist auch nur annähernd
  so günstig.
</p>

${stats([
  { value: '36–45', label: 'Putts pro Runde', note: 'sind typisch für Handicap 54 bis 36.' },
  { value: '32', label: 'ist ein guter Wert', note: 'Die Differenz sind bis zu 13 Schläge.' },
  { value: '3-Putt', label: 'ist der Feind', note: 'Nicht der verpasste 4-Meter-Putt, sondern der zweite Putt daneben.' },
])}

${callout(
  'Das eigentliche Ziel',
  '<p>Anfänger wollen Putts <em>lochen</em>. Gute Spieler wollen <strong>3-Putts vermeiden</strong>. Das ist ein grundlegend anderes Denken – und es ist der Grund, warum Distanzkontrolle wichtiger ist als Zielgenauigkeit. Ein Putt, der einen Meter danebenliegt, aber die richtige Länge hat, ist besser als einer, der auf der Linie war und drei Meter zu kurz blieb.</p>',
  'tip'
)}

${h2('Das Setup beim Putten', 'setup')}
${steps([
  {
    title: 'Augen über dem Ball',
    text: 'Lass aus deiner Ansprechposition einen Ball von deinem Auge fallen. Er sollte auf oder minimal innerhalb des Balls landen. Stehst du zu weit weg, siehst du die Linie schräg und puttest systematisch daneben – ohne dass du es merkst.',
  },
  {
    title: 'Schultern parallel zur Ziellinie',
    text: 'Beim Putten arbeiten die Schultern, nicht die Hände. Stehen sie schräg, läuft der Putter auf einer schrägen Bahn. Das ist neben der Distanzkontrolle der häufigste Putt-Fehler.',
  },
  {
    title: 'Ball leicht vor der Mitte',
    text: 'Etwa eine halbe Ballbreite vor der Standmitte. So triffst du den Ball minimal im Aufwärtsbogen, er rollt schneller sauber ab statt zu hüpfen.',
  },
  {
    title: 'Hände auf oder minimal vor dem Ball',
    text: 'Kein starkes Vorneigen des Schafts wie beim Chip. Der Putter soll sein volles, ohnehin minimales Loft behalten.',
  },
  {
    title: 'Ruhiger Unterkörper',
    text: 'Beine, Hüfte und Kopf bleiben absolut still. Bewegt sich der Kopf während des Putts, verändert sich die Wahrnehmung der Linie – und der Schlag wird ungenau.',
  },
])}

${h2('Distanzkontrolle: der eigentliche Hebel', 'distanz')}
<p>
  Die meisten 3-Putts entstehen nicht, weil der erste Putt die falsche Richtung hatte, sondern weil er
  zwei Meter zu kurz oder zu lang war. Richtungsfehler von einem Meter aus zehn Metern Entfernung sind
  normal und unproblematisch – Längenfehler von drei Metern sind es nicht.
</p>

${h3('Die Pendel-Methode', 'pendel')}
<p>
  Die Länge steuerst du über die <strong>Länge des Rückschwungs</strong>, nicht über die Kraft. Der
  Putter pendelt gleichmäßig: Rückschwung und Durchschwung sind etwa gleich lang, das Tempo bleibt
  immer identisch. Mehr Länge bedeutet größeres Pendel, nicht härterer Schlag.
</p>
${table({
  head: ['Rückschwung', 'Ungefähre Distanz', 'Merkhilfe'],
  rows: [
    ['10 cm', '2–3 m', 'Etwa eine Handbreite'],
    ['20 cm', '5–6 m', 'Bis zur Innenseite des hinteren Fußes'],
    ['30 cm', '9–11 m', 'Bis zur Außenseite des hinteren Fußes'],
    ['40 cm', '14–16 m', 'Deutlich über den Fuß hinaus'],
  ],
  note: 'Die Werte gelten für ein mittelschnelles Grün und sind persönlich zu kalibrieren. Wichtig ist nicht die Zahl, sondern das Prinzip: gleiches Tempo, unterschiedliche Pendellänge.',
})}
${callout(
  'Die 40-Zentimeter-Regel',
  '<p>Ziel jedes langen Putts: Der Ball soll <strong>etwa 40 Zentimeter hinter dem Loch</strong> zum Stehen kommen, wenn er nicht fällt. Zu kurz gibt dem Ball keine Chance, zu lang bringt einen unangenehmen Rückweg. Wer konsequent auf „40 cm dahinter“ spielt, reduziert 3-Putts drastisch.</p>',
  'tip'
)}

${h2('Grün lesen für Anfänger', 'gruen-lesen')}
<p>
  Grün lesen klingt nach Geheimwissen, ist aber zu 80 Prozent simple Beobachtung. Diese vier Schritte
  reichen für Handicap 54 bis 36 vollkommen aus:
</p>
${steps([
  {
    title: 'Beim Anlaufen schon schauen',
    meta: 'Kostet null Zeit',
    text: 'Sieh dir beim Gehen zum Grün an, wo es insgesamt abfällt. Grüns entwässern – das tiefste Gebiet ist meist gut erkennbar. Wasser fließt bergab, dein Ball auch.',
  },
  {
    title: 'Von hinter dem Ball zur Fahne blicken',
    meta: '10 Sekunden',
    text: 'Hock dich hinter den Ball und blicke auf der Linie zur Fahne. Von dieser Position siehst du das Gefälle am besten. Eine Neigung erkennst du daran, dass die Fahne nicht senkrecht zur Grünoberfläche zu stehen scheint.',
  },
  {
    title: 'Die letzten zwei Meter zählen am meisten',
    meta: 'Wichtigster Punkt',
    text: 'Der Ball ist kurz vor dem Loch am langsamsten – dort krümmt er am stärksten. Ein Gefälle direkt am Loch wirkt sich viel stärker aus als eines auf halber Strecke. Lies also vor allem den Bereich um das Loch.',
  },
  {
    title: 'Zielpunkt wählen, nicht Kurve spielen',
    meta: 'Praktische Umsetzung',
    text: 'Wähle einen Punkt neben dem Loch, auf den du geradeaus puttest – und lass den Break den Rest machen. Ein Putt „mit Kurve zu zielen“ funktioniert nicht; ein Zielpunkt schon.',
  },
])}
${callout(
  'Der Anfängerfehler beim Grünlesen',
  '<p>Zu wenig Break einrechnen. Praktisch alle Anfänger unterschätzen die Krümmung und puttet unterhalb der Linie vorbei („amateur side“). Wenn du unsicher bist: Nimm etwas mehr Break an, als du siehst.</p>',
  'warn'
)}

${h2('Kurze Putts: die Zone, die zählt', 'kurze-putts')}
<p>
  Putts unter 1,5 Metern sollten fallen. Wer diese Zone beherrscht, verliert die Angst vor langen
  Putts – denn dann ist ein zweiter Putt aus einem Meter kein Risiko mehr, sondern Routine. Genau
  diese Sicherheit macht die Distanzkontrolle bei langen Putts erst mutig.
</p>
${checklist([
  '<strong>Fest auf die Rückwand spielen.</strong> Bei Putts unter einem Meter nimmt der Break kaum Einfluss, wenn du entschlossen spielst. Zaghafte Putts brechen mehr ab.',
  '<strong>Kopf still halten</strong>, bis du den Ball fallen hörst. Das Hochschauen kurz vor dem Treffen ist der häufigste Grund für verzogene kurze Putts.',
  '<strong>Kein Abbremsen.</strong> Der Durchschwung ist mindestens so lang wie der Rückschwung.',
  '<strong>Kurze Routine.</strong> Je länger du über einem kurzen Putt stehst, desto unsicherer wirst du.',
])}

${h2('Die vier besten Putt-Übungen', 'uebungen')}
${steps([
  {
    title: 'Die Uhr',
    meta: 'Kurze Putts · 10 Minuten',
    text: 'Leg sechs Bälle im Kreis um das Loch, jeweils einen Meter entfernt. Putte alle sechs. Fällt einer nicht, fängst du von vorn an. Ziel: zwei komplette Runden hintereinander. Diese Übung baut mehr Selbstvertrauen auf als jede andere.',
  },
  {
    title: 'Die Leiter',
    meta: 'Distanzkontrolle · 15 Minuten',
    text: 'Putte vom selben Ausgangspunkt auf 3, 6, 9 und 12 Meter Entfernung – jeweils drei Bälle. Ziel ist nicht das Loch, sondern eine Zone von einem Meter Durchmesser. Danach in umgekehrter Reihenfolge zurück. Trainiert genau das, was 3-Putts verhindert.',
  },
  {
    title: 'Tor-Übung',
    meta: 'Startrichtung · 10 Minuten',
    text: 'Steck zwei Tees etwas breiter als einen Ball, 30 Zentimeter vor dem Ball auf der Ziellinie. Putte hindurch, ohne sie zu berühren. Diese Übung deckt schonungslos auf, ob dein Putter auf der Linie startet.',
  },
  {
    title: 'Der 18-Loch-Test',
    meta: 'Ernstfall · 20 Minuten',
    text: 'Spiele auf dem Übungsgrün 18 „Löcher“ mit unterschiedlichen Entfernungen von 1 bis 15 Metern. Zähle deine Putts wie auf einer Runde. Notiere das Ergebnis – dieser Wert ist deine ehrlichste Fortschrittskennzahl.',
  },
])}

${h2('Die häufigsten Putt-Fehler', 'fehler')}
${doDont({
  doTitle: 'So puttest du besser',
  doItems: [
    'Auf Distanz spielen, nicht auf das Loch – bei allem über vier Metern.',
    'Gleiches Tempo, unterschiedliche Pendellänge.',
    'Zielpunkt neben dem Loch wählen statt eine Kurve zu spielen.',
    'Kopf still halten, bis der Ball unterwegs ist.',
    'Vor der Runde fünf Minuten das Grüntempo testen.',
  ],
  dontTitle: 'Das erzeugt 3-Putts',
  dontItems: [
    'Lange Putts zu kurz spielen – der Ball hat nie eine Chance.',
    'Mit den Handgelenken puttet statt mit den Schultern.',
    'Zu weit vom Ball entfernt stehen und die Linie schräg sehen.',
    'Zu wenig Break einrechnen.',
    'Nach jedem verpassten Putt den Putter oder die Technik wechseln.',
  ],
})}
${callout(
  'Das Aufwärmen, das niemand macht',
  '<p>Fünf Minuten auf dem Übungsgrün vor der Runde – nicht um zu üben, sondern um das <strong>Grüntempo</strong> zu spüren. Grüns sind morgens langsamer als nachmittags, nass langsamer als trocken. Wer ohne diesen Test startet, braucht vier Löcher, um sich einzustellen – und verliert dabei drei bis fünf Schläge.</p>',
  'money'
)}
`;

module.exports = article({
  href: '/training/putten.html',
  kicker: 'Training · Putten',
  title: 'Putten',
  metaTitle: 'Putten lernen für Anfänger: Setup, Distanzkontrolle & Übungen | Fairway54',
  description:
    'Putten für Golfanfänger: das richtige Setup, Distanzkontrolle über die Pendel-Methode, Grün lesen in vier Schritten, kurze Putts sicher lochen und die vier wirksamsten Putt-Übungen.',
  lead:
    'Rund 40 Prozent deiner Schläge – und der günstigste Trainingsbereich überhaupt. Mit Pendel-Tabelle, Grünlese-Anleitung und vier Übungen.',
  meta: [
    { icon: 'clock', text: '10 Minuten Lesezeit' },
    { icon: 'trend', text: '40 % aller Schläge' },
    { icon: 'target', text: 'Mit 4 Übungen' },
  ],
  toc: [
    { label: 'Das Setup beim Putten', id: 'setup' },
    { label: 'Distanzkontrolle', id: 'distanz' },
    { label: 'Grün lesen für Anfänger', id: 'gruen-lesen' },
    { label: 'Kurze Putts', id: 'kurze-putts' },
    { label: 'Die vier besten Übungen', id: 'uebungen' },
    { label: 'Die häufigsten Fehler', id: 'fehler' },
  ],
  content,
  faq: [
    {
      q: 'Wie viele Putts sind normal für Anfänger?',
      a: '<p>36 bis 45 Putts pro 18 Löcher sind typisch für Handicap 54 bis 36. Ein guter Wert wären 32. Diese Differenz sind bis zu 13 Schläge – mehr, als du im ersten Jahr durch jede Schwungverbesserung gewinnst.</p>',
    },
    {
      q: 'Wie kontrolliere ich die Länge beim Putten?',
      a: '<p>Über die Länge des Rückschwungs bei gleichbleibendem Tempo, nicht über Kraft. Der Putter pendelt gleichmäßig: Rückschwung und Durchschwung sind etwa gleich lang. Kalibriere auf dem Übungsgrün, welche Pendellänge welcher Distanz entspricht.</p>',
    },
    {
      q: 'Wie lese ich ein Grün?',
      a: '<p>Schau schon beim Anlaufen, wohin das Grün insgesamt abfällt. Hock dich dann hinter den Ball und blicke auf der Linie zur Fahne. Am wichtigsten sind die letzten zwei Meter vor dem Loch – dort ist der Ball am langsamsten und krümmt am stärksten. Wähle dann einen Zielpunkt neben dem Loch, auf den du geradeaus puttest.</p>',
    },
    {
      q: 'Welcher Putter passt zu Anfängern?',
      a: '<p>Ein Mallet-Putter mit großem Kopf und deutlicher Ausrichtungslinie. Er verzeiht Treffer außerhalb der Mitte besser und hilft beim Zielen – der häufigste Putt-Fehler ist falsches Ausrichten. Die Länge richtet sich nach der Körpergröße: 33 Zoll unter 170 cm, 34 Zoll bis 185 cm, 35 Zoll darüber.</p>',
    },
    {
      q: 'Warum werden meine Putts immer zu kurz?',
      a: '<p>Weil fast alle Anfänger unbewusst abbremsen, aus Angst, zu weit zu putten. Setz dir ein anderes Ziel: Der Ball soll etwa 40 Zentimeter hinter dem Loch stehen bleiben, wenn er nicht fällt. Damit korrigiert sich das Problem fast von allein.</p>',
    },
  ],
  related: [
    { href: '/training/kurzspiel-chippen-pitchen.html', label: 'Kurzspiel: Chippen & Pitchen' },
    { href: '/ausruestung/trainingshilfen.html', label: 'Trainingshilfen für zu Hause' },
    { href: '/ausruestung/golfschlaeger-anfaenger.html', label: 'Golfschläger für Anfänger' },
  ],
});
